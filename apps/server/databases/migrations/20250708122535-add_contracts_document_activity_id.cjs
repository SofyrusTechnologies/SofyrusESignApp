/**
 *
 * @param {Parse} Parse
 */
exports.up = async (Parse) => {
  const className = 'contracts_Document';
  const schema = new Parse.Schema(className);
  schema.addArray('activity_id');

  return schema.update();
};

/**
 *
 * @param {Parse} Parse
 */
exports.down = async (Parse) => {
  const className = 'contracts_Document';
  const schema = new Parse.Schema(className);

  schema.deleteField('activity_id');

  return schema.update();
};
