import { storeNafathResponse } from './webSocket.js';

// Nafath Webhook to receive authentication status
export default async function nafathWebhook(req, res) {
  try {

    // Extract required fields from request body
    const { TransactionId, NationalId, Status, Password } = req.body;
    if (!TransactionId || !NationalId || !Status || !Password) {
      throw new Parse.Error(Parse.Error.MISSING_OBJECT_ID, 'Missing required fields');
    }
    if (Password !== process.env.NAFATH_WEBHOOK_PASSWORD) {
      throw new Parse.Error(Parse.Error.PASSWORD_MISSING, 'Invalid webhook password');
    }
    if (Status.toUpperCase() !== 'COMPLETED') {
      throw new Parse.Error(Parse.Error.INVALID_QUERY, 'Nafath authentication has been failed');
    }
    // Prepare message to send via WebSocket
    const messageToSend = {
      type: 'nafath_response',
      payload: {
        Status,
        message: `Nafath transaction ${TransactionId} has status: ${Status}`
      },
    };

    // Store response and attempt to send via WebSocket
    const webSocketResponse = storeNafathResponse(NationalId, messageToSend);

    const nafathVerifications = Parse.Object.extend('nafath_Verifications');
    const nafathVerificationQuery = new nafathVerifications();
    nafathVerificationQuery.set('NationalId', NationalId);
    nafathVerificationQuery.set('TransactionId', TransactionId);
    nafathVerificationQuery.set('Status', Status);

    // Save the verification record
    // await nafathVerificationQuery.save(null, { useMasterKey: true });
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error in nafathWebhook:', error);
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
}
