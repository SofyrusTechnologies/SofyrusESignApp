import verifyToken from "../../verifyAccreproToken.js";
import getSigners from "../../../parsefunction/getSigners.js";

export default async function(req, res) {
  try {
    await verifyToken(req, res, () => {});
    const { email, roleId, organizationId } = req;
    const userQuery = new Parse.Query(Parse.User);
    userQuery.equalTo('email', email);
    const userData = await userQuery.first({ useMasterKey: true });
    if(!userData)res.status(404).send({ error: 'Contacts not found' });
    req.user=userData;
    const result=await getSigners(req)
    result?.length ? res.status(200).send(result) : res.status(200).send([]);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
}