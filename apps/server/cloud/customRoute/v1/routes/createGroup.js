export default async function createGroup(request,response) {
  try {
    // Validate request body
    const { currentUser } = request.body;
    if (!currentUser) {
      response.status(400).json({ error: 'Current user is required to create a group.' });
      return;
    }

    // Generate a random name for the group
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let name = '';
    const charactersLength = characters.length;

    // Generate a random string of length 10
    for (let i = 0; i < 10; i++) {
      name += characters.charAt(Math.floor(Math.random() * charactersLength));
    }

    // Create a new Parse Object for group_Documents
    const groupDocumentsQuery = new Parse.Object('group_Documents');
    groupDocumentsQuery.set('name', name);
    groupDocumentsQuery.set('createdBy', {
      __type: 'Pointer',
      className: '_User',
      objectId: currentUser,
    });

    // Set ACLs to restrict access to the current user only
    const acl = new Parse.ACL();
    acl.setReadAccess(currentUser, true);
    acl.setWriteAccess(currentUser, true);
    groupDocumentsQuery.setACL(acl);

    // Save the new group document
    const savedGroupDocument = await groupDocumentsQuery.save();
    
    // Return the saved group document as a response
    response.status(201).json(savedGroupDocument);
  } catch (err) {

    // send error response
    console.log('err ', err);
    response.status(500).json({ error: 'Failed to create group document', message: err.message });
  }
}
