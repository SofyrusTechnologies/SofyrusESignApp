import axios from 'axios';

// Verify Nafath API
export default async function verifyNafath(req, res) {
  // Validate request
  try {
    const { userId, nationalId, groupId, documentId } = req.body;
    const isAccepro = req?.query?.isAccepro;

    // Validate request
    if (!nationalId) throw new Parse.Error(400, 'Please provide nationalId');
    // Call Nafath API
    // const authenticaResponse = await axios.post(
    //   'https://api.authentica.sa/api/v1/verify-by-nafath',
    //   {
    //     national_id: nationalId,
    //   },
    //   {
    //     headers: {
    //       'X-Authorization': `${process.env.NAFATH_API_KEY}`,
    //       'Content-Type': 'application/json',
    //       Accept: 'Application/json',
    //     },
    //   }
    // );
    // // Handle Nafath response
    // if(authenticaResponse.status !== 200)return res.status(authenticaResponse.status).json(authenticaResponse.data);
    
    // Handle Accepro response
    // if (isAccepro)return res.json(authenticaResponse.data);
    
    if(isAccepro)return res.json({
      success: true,
      data: {
        NationalId: nationalId,
        TransactionId: '1w2e3r4t5y6u7i8o9p0',
        Code: 87,
        Status: 'Completed',
        Password: 'AccrePr0N@f@th#12239',
      },
    });

    return res.json({
      success: true,
      data: {
        NationalId: nationalId,
        TransactionId: '1w2e3r4t5y6u7i8o9p0',
        Code: 87,
        Status: 'Completed',
        Password: 'AccrePr0N@f@th#12239',
      },
    });
  } catch (error) {
    console.log(error);
    throw new Parse.Error(500, 'Something went wrong');
  }
}
