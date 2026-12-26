import { render } from '../../../../testing/render';
import { TrustedBy } from './trusted-by';
import { TRUSTED_BY } from './trusted-by-data';

describe('TrustedBy', () => {
  it('render_WhenTheStripIsRepeated_ReadsEachNameOnlyOnce', async () => {
    // arrange
    const names: readonly string[] = TRUSTED_BY;

    // act
    const element: HTMLElement = await render(TrustedBy);

    // assert
    expect(
      Array.from(
        element.querySelectorAll('ul:not([aria-hidden]) li'),
        (item: Element) => item.textContent,
      ),
    ).toEqual(names);
    expect(element.querySelectorAll('ul')).toHaveLength(2);
  });
});
