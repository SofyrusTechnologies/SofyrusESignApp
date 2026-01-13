/**
 *
 * @param {Parse} Parse
 */
exports.up = async (Parse) => {
  // TODO: set className here
  const className = 'app_external_user_token';
  const schema = new Parse.Schema(className);

  // TODO: Set the schema here
  // Example:
  schema.addString('token');
  schema.addString('name');

  return schema.save();
};

/**
 *
 * @param {Parse} Parse
 */
exports.down = async (Parse) => {
  // TODO: set className here
  const className = 'app_external_user_token';
  const schema = new Parse.Schema(className);

  return schema.purge().then(() => schema.delete());
};
