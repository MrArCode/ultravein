import { Mock } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  TRAINING_PLACES,
  TrainingPhoto,
  TrainingPlace,
} from '../../../institutions/training-places/training-places-data';
import { TrainingMap } from './training-map';

const PHOTO: TrainingPhoto = { src: 'images/training/test.webp', alt: 'Uczestnicy przy fantomie' };

describe('TrainingMap', () => {
  let fixture: ComponentFixture<TrainingMap>;
  const scrollIntoView: Mock<() => void> = vi.fn<() => void>();

  beforeEach(() => {
    scrollIntoView.mockClear();
    // The test browser has no layout and does not know this method.
    Element.prototype.scrollIntoView = scrollIntoView;
  });

  afterEach(() => {
    Reflect.deleteProperty(Element.prototype, 'scrollIntoView');
  });

  async function render(places: readonly TrainingPlace[] = TRAINING_PLACES): Promise<HTMLElement> {
    fixture = TestBed.createComponent(TrainingMap);
    fixture.componentRef.setInput('places', places);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  function withPhotos(...cities: string[]): TrainingPlace[] {
    return TRAINING_PLACES.map((place: TrainingPlace) => ({
      ...place,
      photo: cities.includes(place.city) ? PHOTO : undefined,
    }));
  }

  function findPin(element: HTMLElement, city: string): HTMLElement {
    return Array.from(element.querySelectorAll<HTMLElement>('.map__pin')).find((pin: HTMLElement) =>
      pin.textContent.includes(city),
    )!;
  }

  function point(target: HTMLElement, type: string, pointerType: string): void {
    target.dispatchEvent(
      new PointerEvent(type, {
        pointerType,
        bubbles: type !== 'pointerenter' && type !== 'pointerleave',
      }),
    );
    fixture.detectChanges();
  }

  function click(pin: HTMLElement): void {
    pin.querySelector('button')!.click();
    fixture.detectChanges();
  }

  function moveFocus(from: HTMLElement, to: HTMLElement): void {
    from.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: to }));
    fixture.detectChanges();
  }

  /** Description of the photo that is shown, or null when the bubble is closed. */
  function photoAlt(element: HTMLElement): string | null {
    return element.querySelector('.map__bubble img')?.getAttribute('alt') ?? null;
  }

  it('render_WhenLocationsAreKnown_ShowsEachOnTheMap', async () => {
    // arrange
    const cities: string[] = TRAINING_PLACES.map((place: TrainingPlace) => place.city);

    // act
    const element: HTMLElement = await render();
    const pins: string[] = Array.from(
      element.querySelectorAll('.map__name'),
      (name: Element) => name.textContent,
    );

    // assert
    expect(pins).toEqual(cities);
  });

  it('render_WhenCitiesHaveNoPhotos_OffersNothingToOpen', async () => {
    // arrange
    const places: TrainingPlace[] = TRAINING_PLACES.map((place: TrainingPlace) => ({
      ...place,
      photo: undefined,
    }));

    // act
    const element: HTMLElement = await render(places);

    // assert
    expect(element.querySelector('button')).toBeNull();
    expect(element.querySelector('.hint')).toBeNull();
    expect(element.querySelectorAll('.map__pin:not([aria-hidden])')).toHaveLength(0);
  });

  it('render_WhenACityHasAPhoto_ShowsASmallOneInsteadOfTheDot', async () => {
    // arrange
    const places: TrainingPlace[] = withPhotos('Gdańsk');

    // act
    const element: HTMLElement = await render(places);
    const thumbnails: HTMLImageElement[] = Array.from(
      element.querySelectorAll<HTMLImageElement>('.map__thumbnail'),
    );

    // assert
    expect(thumbnails.map((image: HTMLImageElement) => image.getAttribute('src'))).toEqual([
      'images/training/small/test.webp',
    ]);
    expect(findPin(element, 'Gdańsk').contains(thumbnails[0])).toBe(true);
    expect(element.querySelectorAll('.map__pin--photo')).toHaveLength(1);
  });

  it('pointerenter_WhenMousePointsAtACity_ShowsItsPhotoUntilTheMouseLeaves', async () => {
    // arrange
    const element: HTMLElement = await render(withPhotos('Gdańsk'));
    const pin: HTMLElement = findPin(element, 'Gdańsk');

    // act
    point(pin, 'pointerenter', 'mouse');
    const shown: string | null = photoAlt(element);
    point(pin, 'pointerleave', 'mouse');

    // assert
    expect(shown).toBe(PHOTO.alt);
    expect(photoAlt(element)).toBeNull();
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it('click_WhenMouseLeavesAfterwards_KeepsThePhotoUntilTheNextClick', async () => {
    // arrange
    const element: HTMLElement = await render(withPhotos('Gdańsk'));
    const pin: HTMLElement = findPin(element, 'Gdańsk');

    // act
    point(pin, 'pointerenter', 'mouse');
    click(pin);
    point(pin, 'pointerleave', 'mouse');
    const kept: string | null = photoAlt(element);
    click(pin);

    // assert
    expect(kept).toBe(PHOTO.alt);
    expect(photoAlt(element)).toBeNull();
  });

  it('pointerenter_WhenAnotherCityWasClicked_KeepsTheClickedOne', async () => {
    // arrange
    const element: HTMLElement = await render(withPhotos('Gdańsk', 'Lublin'));
    click(findPin(element, 'Gdańsk'));

    // act
    point(findPin(element, 'Lublin'), 'pointerenter', 'mouse');
    point(findPin(element, 'Lublin'), 'pointerleave', 'mouse');

    // assert
    expect(element.querySelector('.map__bubble strong')?.textContent).toBe('Gdańsk');
  });

  it('click_WhenCityIsTapped_OpensThePhotoAndATapElsewhereClosesIt', async () => {
    // arrange
    const element: HTMLElement = await render(withPhotos('Gdańsk'));
    const pin: HTMLElement = findPin(element, 'Gdańsk');

    // act
    point(pin, 'pointerenter', 'touch');
    const beforeTheTap: string | null = photoAlt(element);
    point(pin, 'pointerleave', 'touch');
    click(pin);
    const shown: string | null = photoAlt(element);
    point(document.body, 'pointerup', 'touch');

    // assert
    expect(beforeTheTap).toBeNull();
    expect(shown).toBe(PHOTO.alt);
    expect(scrollIntoView).toHaveBeenCalledOnce();
    expect(photoAlt(element)).toBeNull();
  });

  it('pointerdown_WhenAFingerScrollsThePage_KeepsThePhoto', async () => {
    // arrange
    const element: HTMLElement = await render(withPhotos('Gdańsk'));
    click(findPin(element, 'Gdańsk'));

    // act
    point(document.body, 'pointerdown', 'touch');
    point(document.body, 'pointercancel', 'touch');

    // assert
    expect(photoAlt(element)).toBe(PHOTO.alt);
  });

  it('focusout_WhenTheFocusLeavesTheCity_ClosesThePhotoButKeepsItForThePhotoItself', async () => {
    // arrange
    const element: HTMLElement = await render(withPhotos('Gdańsk'));
    const pin: HTMLElement = findPin(element, 'Gdańsk');
    click(pin);
    const button: HTMLElement = pin.querySelector('button')!;
    const bubble: HTMLElement = pin.querySelector('.map__bubble')!;

    // act
    moveFocus(button, bubble);
    const kept: string | null = photoAlt(element);
    moveFocus(bubble, document.body);

    // assert
    expect(bubble.tabIndex).toBe(-1);
    expect(bubble.hasAttribute('tabindex')).toBe(true);
    expect(kept).toBe(PHOTO.alt);
    expect(photoAlt(element)).toBeNull();
  });

  it('click_WhenAnotherCityIsOpen_ShowsOnlyTheNewOne', async () => {
    // arrange
    const element: HTMLElement = await render(withPhotos('Gdańsk', 'Lublin'));

    // act
    click(findPin(element, 'Gdańsk'));
    click(findPin(element, 'Lublin'));

    // assert
    expect(element.querySelectorAll('.map__bubble')).toHaveLength(1);
    expect(element.querySelector('.map__bubble strong')?.textContent).toBe('Lublin');
    expect(element.querySelectorAll('button[aria-expanded="true"]')).toHaveLength(1);
  });

  it('keydown_WhenEscapeIsPressed_ClosesThePhoto', async () => {
    // arrange
    const element: HTMLElement = await render(withPhotos('Gdańsk'));
    click(findPin(element, 'Gdańsk'));

    // act
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    // assert
    expect(photoAlt(element)).toBeNull();
  });

  it('keydown_WhenThePhotoHasTheFocus_ReturnsTheFocusToTheCity', async () => {
    // arrange
    const element: HTMLElement = await render(withPhotos('Gdańsk'));
    document.body.append(element);
    const pin: HTMLElement = findPin(element, 'Gdańsk');
    click(pin);
    pin.querySelector<HTMLElement>('.map__bubble')!.focus();

    // act
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    const focused: Element | null = document.activeElement;
    const button: Element | null = pin.querySelector('button');
    element.remove();

    // assert
    expect(photoAlt(element)).toBeNull();
    expect(button).not.toBeNull();
    expect(focused).toBe(button);
  });

  it('render_WhenLocationsAreProjected_PlacesPinsByGeography', async () => {
    // arrange
    const cities: string[] = ['Jelenia Góra', 'Warszawa', 'Krosno'];

    // act
    const element: HTMLElement = await render();
    const pins: HTMLElement[] = Array.from(element.querySelectorAll<HTMLElement>('.map__pin'));
    const [jeleniaGora, warszawa, krosno]: CSSStyleDeclaration[] = cities.map(
      (city: string) => pins.find((pin: HTMLElement) => pin.textContent.includes(city))!.style,
    );

    // assert
    expect(parseFloat(jeleniaGora.left)).toBeLessThan(parseFloat(warszawa.left));
    expect(parseFloat(warszawa.left)).toBeLessThan(parseFloat(krosno.left));
    expect(parseFloat(warszawa.top)).toBeLessThan(parseFloat(jeleniaGora.top));
    expect(parseFloat(jeleniaGora.top)).toBeLessThan(parseFloat(krosno.top));
  });
});
