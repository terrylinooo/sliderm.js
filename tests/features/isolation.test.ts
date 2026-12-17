import html from '../fixtures/html';
import Sliderm from '../../src/sliderm';

describe('Testing several sliders on the same page...', () => {
  beforeEach(() => {
    document.body.innerHTML = `<div id="a">${html()}</div><div id="b">${html()}</div>`;
  });

  test('The options are not shared.', () => {
    const a = new Sliderm('#a .sliderm', { columns: 3, _arrow: { size: 20 } });
    const b = new Sliderm('#b .sliderm', { arrow: false });

    expect(a.getOption('columns')).toBe(3);
    expect(b.getOption('columns')).toBe(4);
    expect(a.getOption('arrow')).toBe(true);

    b.updateOption('arrow.color', '#123456');
    expect(a.getOption('arrow.color')).toBe('#ffffff');
    expect(a.getOption('arrow.size')).toBe(20);
    expect(b.getOption('arrow.size')).toBe(16);
  });

  test('The extensions are not shared.', () => {
    const component = jest.fn();
    const module = jest.fn();
    Object.defineProperty(component, 'name', { value: 'myComponent' });
    Object.defineProperty(module, 'name', { value: 'myModule' });

    const a = new Sliderm('#a .sliderm', { myComponent: true, extensions: [component, module] });
    const b = new Sliderm('#b .sliderm', { myComponent: true });
    expect(component).toHaveBeenCalledTimes(1);

    // eslint-disable-next-line no-console
    console.error = jest.fn();
    a.go('myModule', 1);
    b.go('myModule', 2);
    expect(module).toHaveBeenCalledTimes(1);
    expect(module).toHaveBeenCalledWith(a, a.slider, 1);
  });
});
