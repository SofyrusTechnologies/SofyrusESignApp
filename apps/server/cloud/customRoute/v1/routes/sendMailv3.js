import axios from 'axios';
import { cloudServerUrl } from '../../../../Utils.js';
import verifyToken from '../../verifyAccreproToken.js';

export default async function sendMailv3(req, res) {
  try {
    await verifyToken(req, res, () => {});
    const APPID = process.env.APP_ID;
    const masterKEY = process.env.MASTER_KEY;
    const params = req?.body;
    const mailResponse = await axios.post(cloudServerUrl + '/functions/sendmailv3', params, {
      headers: {
        'Content-Type': 'application/json',
        'X-Parse-Application-Id': APPID,
        'X-Parse-Master-Key': masterKEY,
      },
    });
    res.status(200).send(mailResponse.data);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
}
