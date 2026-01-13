/**
 *
 * @param {Parse} Parse
 */
exports.up = async (Parse) => {
  // TODO: set className here
  const className = 'signers_Nafath_Token_Document';
  const schema = new Parse.Schema(className);

  // TODO: Set the schema here
  // Example:
  schema.addString('token');
  schema.addPointer('DocumentId', 'contracts_Document');
  schema.addPointer('NationalId', 'nafath_Verifications');
  schema.addPointer('UserId', '_User');
  return schema.save();
};

/**
 *
 * @param {Parse} Parse
 */
exports.down = async (Parse) => {
  // TODO: set className here
  const className = 'signers_Nafath_Token_Document';
  const schema = new Parse.Schema(className);
  schema.deleteField('token');
  schema.deleteField('DocumentId');
  schema.deleteField('NationalId');
  schema.deleteField('UserId');

  return schema.purge().then(() => schema.delete());
};
