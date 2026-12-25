import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Hero } from './hero';

describe('Hero', () => {
  it('render_WhenChoosingTraining_LinksToCoursesAndTheWorkshopMap', async () => {
    // arrange
    TestBed.configureTestingModule({ imports: [Hero], providers: [provideRouter([])] });

    // act
    const fixture: ComponentFixture<Hero> = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement as HTMLElement;

    // assert
    expect(element.querySelector('a[href="/kursy"]')).not.toBeNull();
    expect(element.querySelector('a[href="/#mapa"]')?.textContent).toContain('Gdzie szkoliliśmy');
  });

  it('changePhoto_WhenMovingAcrossBothEnds_WrapsAndUpdatesAlternativeText', async () => {
    // arrange
    TestBed.configureTestingModule({ imports: [Hero], providers: [provideRouter([])] });
    const fixture: ComponentFixture<Hero> = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement as HTMLElement;
    const image: HTMLImageElement = element.querySelector('img')!;
    const controls: NodeListOf<HTMLButtonElement> = element.querySelectorAll('button');

    // act
    controls[0].click();
    await fixture.whenStable();
    const lastPhoto: string = image.src;
    const lastDescription: string = image.alt;
    controls[1].click();
    await fixture.whenStable();

    // assert
    expect(lastPhoto).toContain('workshop-vr.webp');
    expect(lastDescription).toContain('symulatorem');
    expect(image.src).toContain('hero-cannulation.webp');
    expect(image.alt).not.toBe(lastDescription);
  });
});
