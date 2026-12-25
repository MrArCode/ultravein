import {
  EnvironmentProviders,
  inject,
  provideEnvironmentInitializer,
  Renderer2,
  RendererFactory2,
  RendererType2,
} from '@angular/core';
import { bindShortWords } from './bind-short-words';

/**
 * Applies {@link bindShortWords} to every text the application renders, in the browser and during
 * prerendering. Texts in templates and data files can be written with ordinary spaces.
 */
export function providePolishTypography(): EnvironmentProviders {
  return provideEnvironmentInitializer(() => {
    const factory: RendererFactory2 = inject(RendererFactory2);
    const createRenderer: RendererFactory2['createRenderer'] = factory.createRenderer.bind(factory);
    const prepared: WeakSet<Renderer2> = new WeakSet<Renderer2>();

    // The factory hands out the same renderer many times; each one is prepared once.
    factory.createRenderer = (host: unknown, type: RendererType2 | null): Renderer2 => {
      const renderer: Renderer2 = createRenderer(host, type);
      if (!prepared.has(renderer)) {
        prepared.add(renderer);
        bindTexts(renderer);
      }
      return renderer;
    };
  });
}

function bindTexts(renderer: Renderer2): void {
  const createText: Renderer2['createText'] = renderer.createText.bind(renderer);
  const setValue: Renderer2['setValue'] = renderer.setValue.bind(renderer);
  renderer.createText = (value: string): unknown => createText(bindShortWords(value));
  renderer.setValue = (node: unknown, value: string): void => setValue(node, bindShortWords(value));
}
