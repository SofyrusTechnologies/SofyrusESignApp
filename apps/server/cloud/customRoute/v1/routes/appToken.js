import jwt from 'jsonwebtoken';
export default async function appToken(request, response) {
    const appToken = jwt.sign({ tokenFor: 'externalUser', appId: process.env.APP_ID }, process.env.MASTER_KEY, { expiresIn: '100y' });
    const name = request?.body?.name || 'ExternalUser';
    const NafathToken = Parse.Object.extend('app_external_user_token');
    const query = new Parse.Query(NafathToken);
    query.equalTo('name', name);
    let tokenObj = await query.first({ useMasterKey: true });
    if (!tokenObj) {
        tokenObj = new NafathToken();
    }
    tokenObj.set('name', name);
    tokenObj.set('token', appToken);
    await tokenObj.save(null, { useMasterKey: true });

    return response.status(200).json({ appToken });
}