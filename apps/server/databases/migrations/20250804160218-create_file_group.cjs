/**
 *
 * @param {Parse} Parse
 */
exports.up = async (Parse) => {
  // TODO: set className here
  const className = 'group_Documents';
  const schema = new Parse.Schema(className);

  // TODO: Set the schema here
  // Example:
  schema.addString('name');
  schema.addPointer('createdBy', '_User');

  return schema.save();
};

/**
 *
 * @param {Parse} Parse
 */
exports.down = async (Parse) => {
  // TODO: set className here
  const className = 'group_Documents';
  const schema = new Parse.Schema(className);

  return schema.purge().then(() => schema.delete());
};
