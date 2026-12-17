import createOptions from '../../src/core/options';
import config from '../../src/core/config';

describe('Unit testing for the options...', () => {
  test('Fill in the missing fields of a detailed setting.', () => {
    const options = createOptions({
      _arrow: { size: 20 },
      _touch: undefined,
      columns: '3' as unknown as number,
    });
    expect(options.getOption).toBeUndefined();
    // eslint-disable-next-line no-underscore-dangle
    expect(options._arrow).toEqual({ ...config._arrow, size: 20 });
    // eslint-disable-next-line no-underscore-dangle
    expect(options._touch).toEqual(config._touch);
    expect(options.columns).toBe(3);
  });

  test('The breakpoints replace the default ones.', () => {
    // eslint-disable-next-line no-underscore-dangle
    expect(createOptions({ _breakpoint: { columns: { 1: 500 } } })._breakpoint).toEqual({
      columns: { 1: 500 },
    });
  });

  test('Nothing is shared with the given options or the default ones.', () => {
    const node = document.body;
    const given = { _arrow: { size: 20 }, _custom: { list: [{ a: 1 }], node }, extensions: [] };
    const options = createOptions(given);
    /* eslint-disable no-underscore-dangle */
    options._arrow.size = 13;
    options._preview.edge = 1;
    options._breakpoint.columns[3] = 1;
    (options._custom as any).list[0].a = 2;
    options.extensions.push(() => {});
    expect(given).toEqual({
      _arrow: { size: 20 },
      _custom: { list: [{ a: 1 }], node },
      extensions: [],
    });
    expect((options._custom as any).node).toBe(node);
    expect(config._preview.edge).toBe(40);
    expect(config._breakpoint.columns[3]).toBe(960);
    expect(config.extensions).toEqual([]);
    /* eslint-enable no-underscore-dangle */
  });

  test('An object that contains itself', () => {
    const tree: { name: string; children: unknown[] } = { name: 'a', children: [] };
    tree.children.push(tree);
    const { _tree: copy } = createOptions({ _tree: tree });
    expect(copy).not.toBe(tree);
    expect((copy as typeof tree).name).toBe('a');
    expect((copy as typeof tree).children[0]).toBe(copy);
  });
});
