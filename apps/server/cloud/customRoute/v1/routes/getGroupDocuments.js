export default async function getGroupDocuments(request, response) {
  try {
    const query = new Parse.Query('contracts_Document');
    query.equalTo('groupId', {
      __type: 'Pointer',
      className: 'group_Documents',
      objectId: request?.params?.groupId,
    });
    query.include('ExtUserPtr');
    query.include('ExtUserPtr.TenantId');
    query.include('CreatedBy');
    query.include('Signers');
    query.include('SendinOrder');
    query.include('AuditTrail.UserPtr');
    query.include('Placeholders');
    query.include('DeclineBy');
    query.notEqualTo('IsArchive', true);
    const groupDocuments = await query.find({ useMasterKey: true });

    if (groupDocuments.length > 0) {
      const parseRes = groupDocuments.map(doc => JSON.parse(JSON.stringify(doc)));
      return response.json(parseRes);
    } else {
      return response.status(404).json({ error: 'No group documents found!' });
    }
  } catch (err) {
    console.log('Err', err);
    return response.status(500).json({ error: 'Something went wrong, please try again later!' });
  }
}
