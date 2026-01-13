import verifyToken from "../../verifyAccreproToken.js";

export default async function replaceDeclinedSigner(request, response) {
  try {
    await verifyToken(request,response,()=>{})
    const documentId = request?.body?.documentId;
    const signerIdToReplace = request?.body?.signerIdToReplace;
    const newSignerId = request?.body?.newSignerId;
    const newSignerObj = {
      __type: 'Pointer',
      className: 'contracts_Contactbook',
      objectId: newSignerId,
    };

    if (!documentId || !signerIdToReplace || !newSignerId) {
      return response.status(400).json({ error: 'Missing required parameters.' });
    }

    const Document = new Parse.Query('contracts_Document');
    Document.equalTo('objectId', documentId);
    Document.include('Signers');

    const document = await Document.first({ useMasterKey: true });

    if (!document) {
      return response.status(404).json({ error: 'Document not found.' });
    }

    const documentJSON = document.toJSON();

    let signers = documentJSON.Signers;
    let placeholders = documentJSON.Placeholders;
    let auditTrail=documentJSON.AuditTrail;

    let signerIndex = -1;
    let placeholderIndex = -1;
    let auditIndex=-1;

    if (placeholders.length) {
      signerIndex = documentJSON?.Signers?.findIndex(
        signer => signer?.objectId === signerIdToReplace
      );
      placeholderIndex = documentJSON?.Placeholders?.findIndex(
        item => item?.signerObjId === signerIdToReplace
      );
      auditIndex = documentJSON?.AuditTrail?.findIndex(
        audit => audit.UserPtr.objectId === signerIdToReplace
      );
    }

    const placeHolderObj = {
      ...placeholders[placeholderIndex],
      signerPtr: newSignerObj,
      signerObjId: newSignerId,
    };

    if (!signers || signers.length === 0) {
      return response.status(400).json({ error: 'No signers found in the document.' });
    }

    if (signerIndex === -1 || placeholderIndex === -1) {
      return response.status(404).json({ error: 'Signer not found.' });
    }

    if (placeholders.length) {
      document.set(`Placeholders.${placeholderIndex}`, placeHolderObj);
      document.set(`Signers.${signerIndex}`, newSignerObj); // Update the objectId of the pointer
    }
    document.unset('DeclineReason');
    document.unset('IsDeclined');
    document.unset('DeclineBy');

    if (auditTrail && auditIndex !== -1) {
      auditTrail.splice(auditIndex, 1);
      if (auditTrail.length === 0) {
        document.unset('AuditTrail');
      } else {
        document.set('AuditTrail', auditTrail);
      }
    }
    await document.save(null, { useMasterKey: true });

    return response.json({ success: true, message: 'Signer replaced successfully.' });
  } catch (error) {
    console.error('Error replacing signer:', error);
    return response.status(500).json({ error: 'Failed to replace signer.' });
  }
}
