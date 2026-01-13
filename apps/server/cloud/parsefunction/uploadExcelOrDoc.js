// import axios from 'axios';
// import getPresignedUrl from './getSignedUrl.js';

// export default async function uploadExcelOrDoc(file) {
//   try {
//     const formData = {
//       grant_type: process.env.GRANT_TYPE,
//       scope: process.env.SCOPE,
//       client_secret: process.env.CLIENT_SECRET,
//       client_id: process.env.CLIENT_ID,
//     };

//     const response = await axios.post(
//       `https://login.microsoftonline.com/${process.env.TENANT_ID}/oauth2/v2.0/token`,
//       formData,
//       { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
//     );

//     const parsedUrl = new URL(file.params.fileUrl);

//     const pathname = parsedUrl.pathname;

//     const filename = pathname.substring(pathname.lastIndexOf('/') + 1);

//     const url = await getPresignedUrl(file.params.fileUrl, '');
//     const fileBuffer = await axios.get(url, {
//       responseType: 'arraybuffer',
//     });

//     const fileArrayBuffer = fileBuffer.data;
//     const fileStream = Buffer.from(fileArrayBuffer);
//     const driveResponse = await axios.put(
//       `https://graph.microsoft.com/v1.0/users/support@accrepro01.onmicrosoft.com/drive/root:/convertdocs/${filename}:/content`,
//       fileStream,
//       {
//         headers: {
//           'Content-Type': 'application/octet-stream',
//           'Content-Length': fileStream.length,
//           Authorization: response.data.access_token,
//         },
//         responseType: 'json',
//       }
//     );

//     const pdfFile = await axios.get(
//       `https://graph.microsoft.com/v1.0/users/support@accrepro01.onmicrosoft.com/drive/items/${driveResponse.data.id}/content?format=pdf`,
//       {
//         headers: {
//           Authorization: response.data.access_token,
//         },
//         responseType: 'arraybuffer',
//       }
//     );

//     const parseFile = new Parse.File('generated.pdf', {
//       base64: Buffer.from(pdfFile.data).toString('base64'),
//     });
//     const savePdf = await parseFile.save({ useMasterKey: true });

//     // setTimeout(() => {
//     //   deleteFile(driveResponse, response);
//     // }, 5000);
//     return savePdf.url();
//   } catch (err) {
//     console.log('error', err);
//   }
// }

// async function deleteFile(driveResponse,response) {
//   await axios.delete(
//     `https://graph.microsoft.com/v1.0/users/support@accrepro01.onmicrosoft.com/drives/${driveResponse.data.parentReference.driveId}/items/${driveResponse.data.id}`,
//     {
//       headers: {
//         Authorization: response.data.access_token,
//       },
//       responseType: 'json',
//     }
//   );
// }


import axios from 'axios';
import getPresignedUrl from './getSignedUrl.js';

let cachedToken = null;
let tokenExpiry = 0;

async function getAccessToken() {
  if (cachedToken && Date.now() < tokenExpiry) return cachedToken;

  const response = await axios.post(
    `https://login.microsoftonline.com/${process.env.TENANT_ID}/oauth2/v2.0/token`,
    new URLSearchParams({
      grant_type: process.env.GRANT_TYPE,
      scope: process.env.SCOPE,
      client_secret: process.env.CLIENT_SECRET,
      client_id: process.env.CLIENT_ID,
    }).toString(),
    { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
  );

  cachedToken = response.data.access_token;
  tokenExpiry = Date.now() + response.data.expires_in * 1000 - 60000;
  return cachedToken;
}

export default async function uploadExcelOrDoc(file) {
  try {
    const [accessToken, presignedUrl] = await Promise.all([
      getAccessToken(),
      getPresignedUrl(file.params.fileUrl, '')
    ]);

    const parsedUrl = new URL(file.params.fileUrl);
    const filename = parsedUrl.pathname.split('/').pop();

    const fileBuffer = (await axios.get(presignedUrl, { responseType: 'arraybuffer' })).data;
    
    const uploadRes = await axios.put(
      `https://graph.microsoft.com/v1.0/users/support@accrepro01.onmicrosoft.com/drive/root:/convertdocs/${filename}:/content`,
      fileBuffer,
      {
        headers: {
          'Content-Type': 'application/octet-stream',
          'Content-Length': fileBuffer.byteLength,
          Authorization: `Bearer ${accessToken}`,
        }
      }
    );

    const pdfRes = await axios.get(
      `https://graph.microsoft.com/v1.0/users/support@accrepro01.onmicrosoft.com/drive/items/${uploadRes.data.id}/content?format=pdf`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        responseType: 'arraybuffer',
      }
    );

    const parseFile = new Parse.File('generated.pdf', {
      base64: Buffer.from(pdfRes.data).toString('base64'),
    });

    const savedPdf = await parseFile.save({ useMasterKey: true });

    // deleteFileLater(uploadRes.data.id, uploadRes.data.parentReference.driveId, accessToken);
    
    return savedPdf.url();
  } catch (err) {
    console.error('Upload failed:', err.message);
    throw err;
  }
}

function deleteFileLater(itemId, driveId, token) {
  setTimeout(() => {
    axios.delete(
      `https://graph.microsoft.com/v1.0/users/support@accrepro01.onmicrosoft.com/drives/${driveId}/items/${itemId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    ).catch(err => console.warn('Delete failed:', err.message));
  }, 5000);
}
