import { Location } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  inject,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  Event as RouterEvent,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { Icon } from '../../shared/icon';
import { Logo } from '../logo';
import { NAV_ITEMS, NavItem } from '../navigation';

/** Distance after which the header of the home page stops being transparent. */
const SOLID_AFTER_PX: number = 24;
/** Widest screen with the folded menu; the same as in the stylesheet. */
const FOLDED_MENU_MAX_PX: number = 760;

@Component({
  selector: 'uv-site-header',
  imports: [Icon, Logo, RouterLink, RouterLinkActive],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
})
export class SiteHeader {
  /** Address of the page; the browser knows it before the router finishes the first navigation. */
  private readonly url: WritableSignal<string> = signal(inject(Location).path());

  protected readonly isHome: Signal<boolean> = computed(
    () => this.url().split(/[?#]/)[0].replace('/', '') === '',
  );
  protected readonly navItems: readonly NavItem[] = NAV_ITEMS.filter(
    (item: NavItem) => item.path !== '/terminarz',
  );
  protected readonly menuOpen: WritableSignal<boolean> = signal(false);
  protected readonly scrolled: WritableSignal<boolean> = signal(false);
  /** False in the prerendered page until the application takes it over. */
  protected readonly interactive: WritableSignal<boolean> = signal(false);
  /** Moment when the application took the page over, on the clock of the events. */
  private interactiveAt: number = 0;

  constructor() {
    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((event: RouterEvent) => {
        if (event instanceof NavigationEnd) {
          this.url.set(event.urlAfterRedirects);
          this.closeMenu();
        }
      });

    const destroyRef: DestroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const update: () => void = () => this.scrolled.set(window.scrollY > SOLID_AFTER_PX);
      window.addEventListener('scroll', update, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', update));
      update();

      // A menu left open would come back after the phone is turned sideways and upright again.
      const closeOnWideScreen: () => void = () => {
        if (window.innerWidth > FOLDED_MENU_MAX_PX) {
          this.closeMenu();
        }
      };
      window.addEventListener('resize', closeOnWideScreen);
      destroyRef.onDestroy(() => window.removeEventListener('resize', closeOnWideScreen));

      this.interactiveAt = performance.now();
      this.interactive.set(true);
    });
  }

  /** Taps from before the scripts started are replayed; however many there were, they open the menu. */
  protected toggleMenu(event: MouseEvent): void {
    const replayed: boolean = event.timeStamp < this.interactiveAt;
    this.menuOpen.update((open: boolean) => replayed || !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  /** Returns the focus to the button that opened the menu; without an open menu the focus stays. */
  protected closeMenuOnEscape(toggle: HTMLElement): void {
    if (this.menuOpen()) {
      this.closeMenu();
      toggle.focus();
    }
  }

  /** Closes the menu when the keyboard focus moves from the header to the page behind it. */
  protected closeMenuOnLeave(event: FocusEvent): void {
    const header: HTMLElement = event.currentTarget as HTMLElement;
    if (event.relatedTarget instanceof Node && !header.contains(event.relatedTarget)) {
      this.closeMenu();
    }
  }
}
