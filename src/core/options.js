import config from './config';

const isPlainObject = (value) => Object.prototype.toString.call(value) === '[object Object]';

/**
 * Copy the arrays and the plain objects, so that they are not shared.
 *
 * @param {Mixed} value The value.
 * @param {Map} seen The copies so far, because an object can contain itself.
 * @return {Mixed}
 */
const copy = (value, seen = new Map()) => {
  const isArray = Array.isArray(value);
  const isCopied =
    isArray ||
    (isPlainObject(value) && [Object.prototype, null].includes(Object.getPrototypeOf(value)));
  if (!isCopied) {
    return value;
  }
  if (!seen.has(value)) {
    const result = isArray ? [] : {};
    seen.set(value, result);
    Object.keys(value).forEach((key) => {
      result[key] = copy(value[key], seen);
    });
  }
  return seen.get(value);
};

/**
 * Make sure that the number of columns is usable.
 *
 * @param {Mixed} value The value.
 * @param {Number} defaults What to use if the value is invalid.
 * @return {Number}
 */
export const toColumns = (value, defaults) => (Number(value) > 0 ? Number(value) : defaults);

/**
 * Create the options of an instance. The fields missing from a detailed setting,
 * the ones with the prefix "_", are filled in from the default settings.
 *
 * @param {Object} options The options given by the user.
 * @return {Object}
 */
export default function createOptions(options) {
  const result = copy(config);
  const given = copy({ ...options });

  Object.keys(given).forEach((name) => {
    if (given[name] === undefined) {
      return;
    }
    if (name.startsWith('_') && isPlainObject(result[name]) && isPlainObject(given[name])) {
      Object.assign(result[name], given[name]);
    } else {
      result[name] = given[name];
    }
  });
  result.columns = toColumns(result.columns, config.columns);
  return result;
}
