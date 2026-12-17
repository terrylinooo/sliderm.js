import html from '../fixtures/html';
import Sliderm from '../../src/sliderm';
import { cssWrapper } from '../../src/core/selector';

describe('Unit testing for module init...', () => {
  let sliderm = null;

  beforeEach(() => {
    document.body.innerHTML = html();
    sliderm = null;
  });

  test('Check the initialization status.', () => {
    jest.useFakeTimers();
    sliderm = new Sliderm('.sliderm');

    setTimeout(() => {
      const root = sliderm.getRoot();
      expect(root.classList.contains(`${cssWrapper}--initialized`)).toBe(true);
    }, 3000);

    jest.runAllTimers();
  });

  test('The spinner is displayed with the given color.', () => {
    sliderm = new Sliderm('.sliderm', { _spinner: { color: 'red' } });
    const spinner = sliderm.getRoot().querySelector('.sliderm__spinner');
    expect(spinner.style.color).toBe('red');
    expect(sliderm.getRoot().className).toBe('sliderm sliderm--initialize');
    sliderm.destroy();
    expect(spinner.isConnected).toBe(false);
  });

  test('The class names tell the state.', () => {
    jest.useFakeTimers();
    const root = document.querySelector<HTMLElement>('.sliderm');
    root.classList.add(`${cssWrapper}--initialized`);
    sliderm = new Sliderm(root, { duration: 100 });
    expect(root.className).toBe('sliderm sliderm--initialize');
    jest.advanceTimersByTime(149);
    expect(root.className).toBe('sliderm sliderm--initialize');
    jest.advanceTimersByTime(1);
    expect(root.className).toBe('sliderm sliderm--initialized');
  });
});
