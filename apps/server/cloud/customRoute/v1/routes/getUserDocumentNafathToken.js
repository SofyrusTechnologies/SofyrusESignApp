import jwt from 'jsonwebtoken';

// Get Nafath token for user and document
export default async function getUserDocumentNafathToken(req, res) {
  try {
    // Extract userId and documentId from request parameters
    const userId = req.params.userId;
    const documentId = req.params.documentId;
    if (!userId || !documentId) {
      return res.status(400).json({ error: 'Please provide userId and documentId' });
    }

    // Query the database for the Nafath token
    const documentNafathTokenQuery = new Parse.Query('signers_Nafath_Token_Document');
    documentNafathTokenQuery.equalTo('UserId', {
      __type: 'Pointer',
      className: '_User',
      objectId: userId,
    });
    documentNafathTokenQuery.equalTo('DocumentId', {
      __type: 'Pointer',
      className: 'contracts_Document',
      objectId: documentId,
    });

    // Fetch the token
    const nafathToken = await documentNafathTokenQuery.first();

    // If token found check if it's valid
    if (nafathToken?.get('token')) {
      try {
        // Verify the JWT token
        jwt.verify(nafathToken.get('token'), process.env.JWT_SECRET);
      } catch (error) {
        // If token is expired or invalid, return 401
        return res.status(401).json({
          message: 'Authentication Token Expired',
        });
      }
    }

    // Return the Nafath token details
    return res.status(200).json({
      nafathDetails: nafathToken,
    });
  } catch (error) {
    console.error('Error fetching Nafath token:', error);
    return res.status(500).json({ error: 'Something went wrong' });
  }
}
