import Patch from '../../src/core/patch';

describe('Unit testing for the class Patch...', () => {
  const restored = (html) => {
    document.body.innerHTML = html;
    const node = document.body.firstElementChild as HTMLElement;
    const patch = new Patch();
    patch.setStyle(node, 'padding', '1px');
    patch.setStyle(node, 'padding', '2px');
    patch.setAttribute(node, 'tabindex', '-1');
    patch.setAttribute(node, 'tabindex', '-2');
    return { node, patch };
  };

  test('Restore the original HTML.', () => {
    [
      '<p></p>',
      '<p tabindex="3" style="color:red"></p>',
      '<p style="padding: 5px; color: red"></p>',
    ].forEach((html) => {
      const { node, patch } = restored(html);
      expect(node.style.padding).toBe('2px');
      expect(node.getAttribute('tabindex')).toBe('-2');
      patch.restore();
      expect(document.body.innerHTML).toBe(html);
    });
  });

  test('Restore a part of a shorthand, and keep the styles set by others.', () => {
    const { node, patch } = restored('<p style="padding-left: 7px"></p>');
    node.style.color = 'red';
    patch.restore();
    expect(node.style.paddingLeft).toBe('7px');
    expect(node.style.color).toBe('red');
  });

  test('Restore what has not been changed.', () => {
    const { node, patch } = restored('<p title="x"></p>');
    patch.restoreAttribute(node, 'title');
    patch.restoreStyle(node, 'color');
    expect(node.title).toBe('x');
  });
});
