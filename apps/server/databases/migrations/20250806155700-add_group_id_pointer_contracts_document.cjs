/**
 *
 * @param {Parse} Parse
 */
exports.up = async Parse => {
  // TODO: set className here
  const className = 'contracts_Document';
  const schema = new Parse.Schema(className);

  // TODO: Set the schema here
  // Example:
  // schema.addString('name').addNumber('cash');

  schema.addPointer('groupId', 'group_Documents');

  return schema.update();
};

/**
 *
 * @param {Parse} Parse
 */
exports.down = async Parse => {
  // TODO: set className here
  const className = 'contracts_Document';
  const schema = new Parse.Schema(className);

  // TODO: Set the schema here
  // Example:
  schema.deleteField('groupId', 'group_Documents');

  return schema.update();
};
