/**
 *
 * @param {Parse} Parse
 */
exports.up = async (Parse) => {
  // TODO: set className here
  const className = 'signers_Nafath_Token';
  const schema = new Parse.Schema(className);
  schema.addPointer('GroupId','group_Documents');

  return schema.update();
};

/**
 *
 * @param {Parse} Parse
 */
exports.down = async (Parse) => {
  // TODO: set className here
  const className = 'signers_Nafath_Token';
  const schema = new Parse.Schema(className);

  // TODO: Set the schema here
  // Example:
  schema.deleteField('GroupId');

  return schema.update();
};
