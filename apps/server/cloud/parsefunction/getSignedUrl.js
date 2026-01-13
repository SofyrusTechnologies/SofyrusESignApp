import { useLocal } from '../../Utils.js';
import jwt from 'jsonwebtoken';
import { Storage } from '@google-cloud/storage';
import path from 'path';
const __dirname = path.resolve();

const GCP_KEY_FILE_PATH = path.join(__dirname, 'accrepro-sign.json');
const storage=new Storage({
  projectId: process.env.GCP_PROJECT_ID,
  keyFilename: GCP_KEY_FILE_PATH,
})

export default async function getPresignedUrl(url, adapter) {
  // Create a new URL object
  const parsedUrl = new URL(url);

  const pathname = parsedUrl.pathname;

  // Extract the filename from the pathname
  const filename = pathname.substring(pathname.lastIndexOf('/') + 1);


  const bucket = storage.bucket(adapter?.bucketName || process.env.BUCKET);
  const file = bucket.file(filename);
  const options = {
    version: 'v4',
    action: 'read',
    expires: Date.now() + 160 * 1000, // 160 seconds from now
  }

  return file
    .getSignedUrl(options)
    .then(signedUrls => {
      return signedUrls[0]
    })
    .catch(error => {
      console.error('Error generating signed URL:', error);
      throw error;
    });
}

export function getSignedLocalUrl(fileUrl, expirationTimeInSeconds) {
  const secretKey = process.env.MASTER_KEY;
  const exp = expirationTimeInSeconds || 200;
  try {
    // Create the payload with the file URL and expiration time
    const payload = {
      fileUrl,
      exp: Math.floor(Date.now() / 1000) + exp, // Expiry time in seconds
    };

    // Generate the JWT token
    const token = jwt.sign(payload, secretKey);
    // Return the signed URL containing the token
    return `${fileUrl}?token=${token}`;
  } catch (err) {
    console.log('Err while siging local url', err);
    throw new Error('Invalid or expired token.');
  }
}
export async function getSignedUrl(request) {
  try {
    const docId = request.params.docId || '';
    const templateId = request.params.templateId || '';
    const url = request.params.url;
    const fileAdapterId = request.params.fileAdapterId || '';
    if (docId || templateId) {
      try {
        if (fileAdapterId || useLocal !== 'true') {
          const query = new Parse.Query(docId ? 'contracts_Document' : 'contracts_Template');
          query.equalTo('objectId', docId ? docId : templateId);
          query.include('ExtUserPtr.TenantId');
          query.notEqualTo('IsArchive', true);
          const res = await query.first({ useMasterKey: true });
          if (res) {
            const _resDoc = JSON.parse(JSON.stringify(res));
            if (_resDoc?.IsEnableOTP) {
              if (!request?.user) {
                throw new Parse.Error(
                  Parse.Error.INVALID_SESSION_TOKEN,
                  'User is not authenticated.'
                );
              } else {
                let adapterConfig = {};
                if (fileAdapterId) {
                  // `adapterConfig` is used to get file in user's fileAdapter
                  adapterConfig =
                    _resDoc?.ExtUserPtr?.TenantId?.FileAdapters?.find(
                      x => x.id === fileAdapterId
                    ) || {};
                }
                const presignedUrl = getPresignedUrl(url, adapterConfig);
                return presignedUrl;
              }
            } else {
              let adapterConfig = {};
              if (fileAdapterId) {
                // `adapterConfig` is used to get file in user's fileAdapter
                adapterConfig =
                  _resDoc?.ExtUserPtr?.TenantId?.FileAdapters?.find(x => x.id === fileAdapterId) ||
                  {};
              }
              const presignedUrl = getPresignedUrl(url, adapterConfig);
              return presignedUrl;
            }
          }
        } else {
          return url;
        }
      } catch (err) {
        console.log('Err in presigned url', err);
        throw err;
      }
    } else {
      if (!request?.user) {
        throw new Parse.Error(Parse.Error.INVALID_SESSION_TOKEN, 'User is not authenticated.');
      } else {
        if (useLocal !== 'true') {
          const presignedUrl = getPresignedUrl(url);
          return presignedUrl;
        } else {
          return url;
        }
      }
    }
  } catch (err) {
    console.log('error in getsignedurl', err);
    const code = err.code || 400;
    const msg = err.message;
    const error = new Parse.Error(code, msg);
    throw error;
  }
}
