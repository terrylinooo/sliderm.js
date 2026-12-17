import config from './config';
const isPlainObject = (value) => Object.prototype.toString.call(value) === '[object Object]';
/**
 * Copy the arrays and the plain objects, so that they are not shared.
 *
 * @param value The value.
 * @param seen The copies so far, because an object can contain itself.
 */
const copy = (value, seen = new Map()) => {
    const isArray = Array.isArray(value);
    const isCopied = isArray ||
        (isPlainObject(value) && [Object.prototype, null].includes(Object.getPrototypeOf(value)));
    if (!isCopied) {
        return value;
    }
    if (!seen.has(value)) {
        const result = (isArray ? [] : {});
        const source = value;
        seen.set(value, result);
        Object.keys(source).forEach((key) => {
            result[key] = copy(source[key], seen);
        });
    }
    return seen.get(value);
};
/**
 * Make sure that the number of columns is usable.
 *
 * @param value The value.
 * @param defaults What to use if the value is invalid.
 */
export const toColumns = (value, defaults) => Number(value) > 0 ? Number(value) : defaults;
/**
 * Create the options of an instance. The fields missing from a detailed setting,
 * the ones with the prefix "_", are filled in from the default settings.
 *
 * @param options The options given by the user.
 */
export default function createOptions(options) {
    const result = copy(config);
    const given = copy({ ...options });
    Object.keys(given).forEach((name) => {
        if (given[name] === undefined) {
            return;
        }
        const [defaults, value] = [result[name], given[name]];
        if (name.startsWith('_') && isPlainObject(defaults) && isPlainObject(value)) {
            Object.assign(defaults, value);
        }
        else {
            result[name] = value;
        }
    });
    result.columns = toColumns(result.columns, config.columns);
    return result;
}
