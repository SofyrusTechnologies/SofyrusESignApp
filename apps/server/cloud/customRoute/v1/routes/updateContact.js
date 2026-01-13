export default async function updateContact(request, response) {
  try {
    const contactId = request.params.contactId;
    const { Signature='', JobTitle='', Stamp='', Company='',Initials='' } = request.body;

    if (!contactId) {
      return response.status(400).json({ message: "Contact ID is required." });
    }

    const contactQuery = new Parse.Query("contracts_Contactbook");
    const contact = await contactQuery.get(contactId, { useMasterKey: true });

    if (!contact) {
      return response.status(404).json({
        message: "Contact not found.",
      });
    }

    contact.set('Signature',Signature);
    contact.set('JobTitle',JobTitle);
    contact.set('Stamp',Stamp);
    contact.set('Company',Company);
    contact.set('Initials',Initials);

    await contact.save(null, { useMasterKey: true });

    return response.status(200).json({
      message: "Contact updated successfully.",
      data: contact,
    });

  } catch (error) {
    console.error("Error updating contact:", error);
    return response.status(500).json({
      message: "Failed to update contact.",
      error: error.message,
    });
  }
}
