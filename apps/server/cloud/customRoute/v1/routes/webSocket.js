import jwt from 'jsonwebtoken';
import { WebSocketServer } from 'ws';

const clients = new Map();
const nafathResponses = new Map();

// Initialize WebSocket server
function initializeWebSocket(server) {
  const wss = new WebSocketServer({ server });

  // Handle new client connections
  wss.on('connection', (ws, req) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const nationalId = url.searchParams.get('nationalId');
    const userId = url.searchParams.get('userId');
    const groupId = url.searchParams.get('groupId');
    const documentId = url.searchParams.get('documentId');

    console.log(`New client connected! nationalId=${nationalId}`);

    ws.send('Welcome! You are connected to WebSocket server');

    if (nationalId) {
      // clients.set(nationalId, ws);
      clients.set(nationalId, { ws, userId, groupId, documentId });
    }

    // Check if there's a stored response for this nationalId
    ws.on('message', message => {
      console.log(`Message from client (${nationalId}): ${message}`);
    });

    // Close event
    ws.on('close', () => {
      if (clients.get(nationalId) === ws) {
        clients.delete(nationalId);
      }
      console.log(`❌ Client disconnected: ${nationalId}`);
    });

    ws.on('error', err => {
      console.error('🛑 WebSocket error:', err);
    });
  });
}

// Store nafath response and send to client if connected
function storeNafathResponse(nationalId, response) {
  // always store it first
  nafathResponses.set(nationalId, response);

  // const client = clients.get(nationalId);
  const clientInfo = clients.get(nationalId);

  // Try to send immediately if client is connected
  if (!clientInfo) {
    console.log(`⏳ Queued message for ${nationalId}, no client yet`);
    return false;
  }

  const { ws, userId, groupId, documentId } = clientInfo;

  // Send immediately if connected
  if (ws && ws.readyState === ws.OPEN) {
    ws.send(JSON.stringify(response));
    console.log(`📤 Sent message immediately to ${nationalId}`);
    nafathResponses.delete(nationalId);
  }

  // Save token if status is COMPLETED
  if (response.payload.Status.toUpperCase() === 'COMPLETED') {
    if (groupId && userId) {
      // Get the Nafath token document
      saveGroupToken(userId, groupId, nationalId);
    } else if (documentId && userId) {

      // Get the Nafath token document
      saveDocumentToken(userId, documentId, nationalId);
    }
  }
  return true;
}

// Save Nafath token for group file
async function saveGroupToken(userId, groupId, nationalId) {
  const NafathToken = Parse.Object.extend('signers_Nafath_Token');
  const query = new Parse.Query(NafathToken);
  query.equalTo('UserId', { __type: 'Pointer', className: '_User', objectId: userId });
  query.equalTo('GroupId', { __type: 'Pointer', className: 'group_Documents', objectId: groupId });
  query.equalTo('NationalId', {
    __type: 'Pointer',
    className: 'nafath_Verifications',
    objectId: nationalId,
  });

  // Check if token already exists
  let tokenObj = await query.first({ useMasterKey: true });

  // If not, create a new one
  if (!tokenObj) {
    tokenObj = new NafathToken();
  }

  // Create JWT token
  const token = jwt.sign({ userId, nationalId, groupId }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });

  tokenObj.set('UserId', { __type: 'Pointer', className: '_User', objectId: userId });
  tokenObj.set('GroupId', { __type: 'Pointer', className: 'group_Documents', objectId: groupId });
  tokenObj.set('NationalId', {
    __type: 'Pointer',
    className: 'nafath_Verifications',
    objectId: nationalId,
  });
  tokenObj.set('token', token);

  // Save token to database
  await tokenObj.save(null, { useMasterKey: true });
  console.log(`✅ Saved Nafath group token for userId=${userId}, groupId=${groupId}`);
  return;
}

// Save Nafath token for single document
async function saveDocumentToken(userId, documentId, nationalId) {

  // Get the Nafath token document
  const NafathTokenDoc = Parse.Object.extend('signers_Nafath_Token_Document');
  const query = new Parse.Query(NafathTokenDoc);
  query.equalTo('UserId', { __type: 'Pointer', className: '_User', objectId: userId });
  query.equalTo('DocumentId', { __type: 'Pointer', className: 'contracts_Document', objectId: documentId });
  query.equalTo('NationalId', {
    __type: 'Pointer',
    className: 'nafath_Verifications',
    objectId: nationalId,
  });

  // Check if token already exists
  let tokenObj = await query.first({ useMasterKey: true });

  // If not, create a new one
  if (!tokenObj) {
    tokenObj = new NafathTokenDoc();
  }

  // Create JWT token
  const token = jwt.sign({ userId, nationalId, documentId }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });

  // Get the Nafath token document
  tokenObj.set('UserId', { __type: 'Pointer', className: '_User', objectId: userId });
  tokenObj.set('DocumentId', {
    __type: 'Pointer',
    className: 'contracts_Document',
    objectId: documentId,
  });
  tokenObj.set('NationalId', {
    __type: 'Pointer',
    className: 'nafath_Verifications',
    objectId: nationalId,
  });
  tokenObj.set('token', token);

  // Save token to database
  await tokenObj.save(null, { useMasterKey: true });
  console.log(`✅ Saved Nafath document token for userId=${userId}, documentId=${documentId}`);
  return;
}

export { initializeWebSocket, storeNafathResponse };
