/**
 *
 * @param {Parse} Parse
 */
exports.up = async (Parse) => {
  // TODO: set className here
  const className = 'signers_Nafath_Token';
  const schema = new Parse.Schema(className);
  schema.addString('token');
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
  const className = 'signers_Nafath_Token';
  const schema = new Parse.Schema(className);

  return schema.purge().then(() => schema.delete());
};
