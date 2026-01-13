import { Storage } from '@google-cloud/storage';
import * as crypto from 'node:crypto';
import path from "path";
const __dirname = path.resolve();

const GCP_KEY_FILE = path.join(__dirname, 'accrepro-sign.json');

const storage = new Storage({
  projectId: process.env.GCP_PROJECT_ID,
  keyFilename: GCP_KEY_FILE,
});
const bucketName = process.env.BUCKET;

async function uploadFileToS3(buffer, fileName, mimeType, adapter) {
 
  const bucket = storage.bucket(bucketName);

  const prefixId = crypto.randomBytes(16).toString('hex');
  const fileKey = `${prefixId}_${fileName}`;
  const file = bucket.file(fileKey);

  try {
    await file.save(buffer, {
      metadata: {
        contentType: mimeType,
      },
    });

    const [signedUrl] = await file.getSignedUrl({
      action: 'read',
      expires: Date.now() + 15 * 60 * 1000, // URL expires in 15 mins
    });

    return signedUrl;
  } catch (error) {
    console.error('Error uploading file to GCS:', error?.message);
    throw error;
  }
}

export default uploadFileToS3;
