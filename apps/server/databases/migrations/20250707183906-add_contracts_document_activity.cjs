/**
 *
 * @param {Parse} Parse
 */
exports.up = async (Parse) => {
  // TODO: set className here
  const className = 'contracts_Document';
  const schema = new Parse.Schema(className);
  schema.addArray('activity')
  return schema.update();
};

/**
 *
 * @param {Parse} Parse
 */
exports.down = async (Parse) => {
  // TODO: set className here
  const className = 'contracts_Document';
  const schema = new Parse.Schema(className);
  schema.deleteField('activity');
  return schema.update();
};
