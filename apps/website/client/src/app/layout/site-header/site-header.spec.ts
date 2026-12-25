import { Location } from '@angular/common';
import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { SiteHeader } from './site-header';

@Component({ template: '' })
class EmptyPage {}

describe('SiteHeader', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  function configure(): void {
    TestBed.configureTestingModule({
      imports: [SiteHeader],
      providers: [
        provideRouter([
          { path: '', component: EmptyPage },
          { path: 'kursy', component: EmptyPage },
        ]),
      ],
    });
  }

  function getHeader(fixture: ComponentFixture<SiteHeader>): HTMLElement {
    return (fixture.nativeElement as HTMLElement).querySelector('header')!;
  }

  it('render_WhenInnerPageIsOpenedDirectly_IsSolidBeforeTheFirstNavigation', async () => {
    // arrange
    configure();
    TestBed.inject(Location).go('/kursy?forma=online');

    // act
    const fixture: ComponentFixture<SiteHeader> = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();

    // assert
    expect(getHeader(fixture).classList).not.toContain('header--over-photo');
    expect(getHeader(fixture).classList).not.toContain('header--clear');
  });

  it('render_WhenHomePageIsOpened_LiesOnTheHeroPhoto', async () => {
    // arrange
    configure();

    // act
    const fixture: ComponentFixture<SiteHeader> = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();

    // assert
    expect(getHeader(fixture).classList).toContain('header--over-photo');
    expect(getHeader(fixture).classList).toContain('header--clear');
  });

  it('scroll_WhenHomePageIsScrolled_MakesTheHeaderSolid', async () => {
    // arrange
    configure();
    const fixture: ComponentFixture<SiteHeader> = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    vi.spyOn(window, 'scrollY', 'get').mockReturnValue(100);

    // act
    window.dispatchEvent(new Event('scroll'));
    await fixture.whenStable();

    // assert
    expect(getHeader(fixture).classList).not.toContain('header--clear');
  });

  it('toggleMenu_WhenTappedTwiceBeforeTheApplicationStarted_OpensTheMenu', async () => {
    // arrange
    configure();
    const fixture: ComponentFixture<SiteHeader> = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const toggle: HTMLButtonElement = getHeader(fixture).querySelector('button')!;
    const tapAt: (time: number) => void = (time: number): void => {
      const tap: MouseEvent = new MouseEvent('click', { bubbles: true });
      Object.defineProperty(tap, 'timeStamp', { value: time });
      toggle.dispatchEvent(tap);
    };

    // act
    tapAt(-2);
    tapAt(-1);
    await fixture.whenStable();
    const afterReplay: string | null = toggle.getAttribute('aria-expanded');
    tapAt(performance.now() + 1000);
    await fixture.whenStable();

    // assert
    expect(afterReplay).toBe('true');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });

  it('focusout_WhenFocusLeavesTheHeader_ClosesTheMenu', async () => {
    // arrange
    configure();
    const fixture: ComponentFixture<SiteHeader> = TestBed.createComponent(SiteHeader);
    const toggle: HTMLButtonElement = getHeader(fixture).querySelector('button')!;
    toggle.click();
    await fixture.whenStable();

    // act
    toggle.dispatchEvent(
      new FocusEvent('focusout', { bubbles: true, relatedTarget: document.body }),
    );
    await fixture.whenStable();

    // assert
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });

  it('navigate_WhenMenuIsOpen_ClosesTheMenu', async () => {
    // arrange
    configure();
    const fixture: ComponentFixture<SiteHeader> = TestBed.createComponent(SiteHeader);
    const toggle: HTMLButtonElement = getHeader(fixture).querySelector('button')!;
    toggle.click();
    await fixture.whenStable();
    const expandedBefore: string | null = toggle.getAttribute('aria-expanded');

    // act
    await TestBed.inject(Router).navigateByUrl('/kursy');
    await fixture.whenStable();

    // assert
    expect(expandedBefore).toBe('true');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });

  it.each([
    [true, 1],
    [false, 0],
  ])(
    'escape_WhenMenuIsOpen[%s]_MovesTheFocusToItsButton[%s]Times',
    async (menuIsOpen: boolean, times: number) => {
      // arrange
      configure();
      const fixture: ComponentFixture<SiteHeader> = TestBed.createComponent(SiteHeader);
      const header: HTMLElement = getHeader(fixture);
      const toggle: HTMLButtonElement = header.querySelector('button')!;
      if (menuIsOpen) {
        toggle.click();
      }
      await fixture.whenStable();
      const focus: ReturnType<typeof vi.fn> = vi.spyOn(toggle, 'focus');

      // act
      header.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      await fixture.whenStable();

      // assert
      expect(focus).toHaveBeenCalledTimes(times);
      expect(toggle.getAttribute('aria-expanded')).toBe('false');
    },
  );
});
