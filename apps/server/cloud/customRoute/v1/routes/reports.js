import getReport from '../../../parsefunction/getReport.js';
import verifyToken from '../../verifyAccreproToken.js';

export default async function (req, res) {
  try {
    await verifyToken(req, res, () => {});
    const reportId = req?.query?.reportId;
    const limit = req?.query?.limit || 1000;
    const skip = req?.query?.skip || 0;
    const { email, roleId, organizationId } = req;
    const userQuery = new Parse.Query(Parse.User);
    userQuery.equalTo('email', email);
    const userData = await userQuery.first({ useMasterKey: true });
    const userRes = userData?.toJSON();
    const userId = userRes?.objectId || null;

    const result = await getReport({
      params: { userId, reportId, email, roleId, organizationId, limit, skip },
    });
    return result?.length ? res.status(200).json(result) : res.status(200).json([]);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
