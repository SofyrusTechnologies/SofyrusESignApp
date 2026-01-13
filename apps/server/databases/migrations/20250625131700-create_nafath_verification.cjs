/**
 *
 * @param {Parse} Parse
 */
exports.up = async (Parse) => {
  // TODO: set className here
  const className = 'nafath_Verifications';
  const schema = new Parse.Schema(className);
  schema.addString('TransactionId');
  schema.addString('NationalId');
  schema.addString('Status');

  return schema.save();
};

/**
 *
 * @param {Parse} Parse
 */
exports.down = async (Parse) => {
  // TODO: set className here
  const className = 'nafath_Verifications';
  const schema = new Parse.Schema(className);

  return schema.purge().then(() => schema.delete());
};
