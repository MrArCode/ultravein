import { NgOptimizedImage } from '@angular/common';
import { Component, inject, Signal, signal, WritableSignal } from '@angular/core';
import { isActive, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Icon } from '../../shared/ui/icon/icon';
import { NAV_ITEMS, NavItem } from '../navigation';

@Component({
  selector: 'uv-site-header',
  imports: [Icon, NgOptimizedImage, RouterLink, RouterLinkActive],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
})
export class SiteHeader {
  protected readonly isHome: Signal<boolean> = isActive('/', inject(Router), {
    paths: 'exact',
    queryParams: 'ignored',
    fragment: 'ignored',
  });
  protected readonly navItems: readonly NavItem[] = NAV_ITEMS;
  protected readonly homeLinks: readonly NavItem[] = NAV_ITEMS.filter(
    (item: NavItem) => item.path !== '/terminarz' && item.path !== '/o-nas',
  );
  protected readonly menuOpen: WritableSignal<boolean> = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open: boolean) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
