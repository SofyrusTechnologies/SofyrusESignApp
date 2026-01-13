import jwt from 'jsonwebtoken';

// Get Nafath token for user and group
export default async function getNafathToken(req, res) {
  try {
    // Extract userId and groupId from request parameters
    const userId = req.params.userId;
    const groupId = req.params.groupId;
    if (!userId || !groupId) {
      return res.status(400).json({ error: 'Please provide userId and groupId' });
    }

    // Query the database for the Nafath token
    const nafathTokenQuery = new Parse.Query('signers_Nafath_Token');
    nafathTokenQuery.equalTo('UserId', { __type: 'Pointer', className: '_User', objectId: userId });
    nafathTokenQuery.equalTo('GroupId', {
      __type: 'Pointer',
      className: 'group_Documents',
      objectId: groupId,
    });
    const nafathToken = await nafathTokenQuery.first();
    
    // If token found check if it's valid
    if (nafathToken?.get('token')) {
      try {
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
