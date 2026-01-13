import savecontact from '../../../parsefunction/savecontact.js';
import usersignup from '../../../parsefunction/usersignup.js';
import verifyToken from '../../verifyAccreproToken.js';

export default async function (req, res) {
  try {
    await verifyToken(req, res, () => {});
    const { email, roleId, organizationId } = req;
    const userQuery = new Parse.Query(Parse.User);
    userQuery.equalTo('email', email);
    let userData = await userQuery.first({ useMasterKey: true });
    if (!userData) {
      const userDetails = {
        email: email,
        roleId: roleId,
        organizationId: organizationId,
        name: 'accrepro user',
        password: 'AccrePro@12',
        phone: '1234567890',
        company: 'Accrepro',
        jobTitle: 'Dev',
        role: 'contracts_User'
      };
      req.params.userDetails = userDetails;
      const userResponse = await usersignup(req);
      userData = await userQuery.first({ useMasterKey: true });
    }
    const userRes = userData?.toJSON();
    const userDetails = {
      jobTitle: 'Dev',
      company: 'Accrepro',
      role: 'contracts_User',
    };
    req.user = userData;
    req.params = req.body;
    req.params.userDetails = userDetails;
    const userId = userRes?.objectId || null;
    const query = new Parse.Query('contracts_Users');
    query.equalTo('UserId', {
      __type: 'Pointer',
      className: '_User',
      objectId: userId,
    });
    const extuser = await query.first({ useMasterKey: true });
    if (extuser) {
      const user = userId;
      const tenantCreditsQuery = new Parse.Query('partners_Tenant');
      tenantCreditsQuery.equalTo('UserId', {
        __type: 'Pointer',
        className: '_User',
        objectId: user,
      });
      const tenantData = await tenantCreditsQuery.first({ useMasterKey: true });
      req.params.tenantId = tenantData.id;
      const result = await savecontact(req);
      res.status(201).send(result);
    }
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
}
