import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { WorkshopMap } from './workshop-map';

describe('WorkshopMap', () => {
  let fixture: ComponentFixture<WorkshopMap>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkshopMap],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(WorkshopMap);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('selectCity_WhenWarsawIsChosen_ShowsTheCourseProgram', async () => {
    // arrange
    const markers: HTMLButtonElement[] = Array.from(element.querySelectorAll('.marker'));
    const warsaw: HTMLButtonElement = markers.find((marker: HTMLButtonElement) =>
      marker.textContent.includes('Warszawa'),
    )!;

    // act
    warsaw.click();
    await fixture.whenStable();

    // assert
    expect(element.querySelectorAll('[aria-pressed="true"]')).toHaveLength(1);
    expect(warsaw.getAttribute('aria-pressed')).toBe('true');
    expect(element.querySelector('h3')?.textContent).toContain('Warszawa');
    expect(element.querySelector('#workshop-details a')?.getAttribute('href')).toBe(
      '/kursy/ratowac-czy-usuwac',
    );
  });

  it('changeLocation_WhenMovingPastTheLastCity_WrapsToTheKrosnoReport', async () => {
    // arrange
    const controls: NodeListOf<HTMLButtonElement> = element.querySelectorAll('.controls button');
    element.querySelector<HTMLButtonElement>('.marker:last-child')?.click();
    await fixture.whenStable();

    // act
    controls[1].click();
    await fixture.whenStable();

    // assert
    expect(element.querySelector('.marker')?.getAttribute('aria-pressed')).toBe('true');
    expect(element.querySelector('h3')?.textContent).toContain('Krosno');
    expect(element.querySelector('h4')?.textContent).toContain('USG');
    expect(element.querySelector<HTMLAnchorElement>('#workshop-details a')?.hostname).toBe(
      'pans.krosno.pl',
    );
  });

  it('changeLocation_WhenMovingBeforeTheFirstCity_IdentifiesThePreviewLocation', async () => {
    // arrange
    const previous: HTMLButtonElement | null = element.querySelector('.controls button');

    // act
    previous?.click();
    await fixture.whenStable();

    // assert
    expect(element.querySelector('.marker:last-child')?.getAttribute('aria-pressed')).toBe('true');
    expect(element.querySelector('#workshop-details')?.textContent).toContain(
      'Przykładowa lokalizacja',
    );
  });
});
