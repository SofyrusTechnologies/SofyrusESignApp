export default async function getAppToken(request, response) {
    const name = request?.query?.name || 'ExternalUser';
    const NafathToken = Parse.Object.extend('app_external_user_token');
    const query = new Parse.Query(NafathToken);
    query.equalTo('name', name);
    const tokenObj = await query.first({ useMasterKey: true });    
    if (tokenObj) {
        return response.status(200).json({ token: tokenObj.get('token'), name: tokenObj.get('name') });
    } else {
        return response.status(404).json({ error: 'Token not found' });
    }
}