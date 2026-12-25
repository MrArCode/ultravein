import { inject, Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { PageMetaService } from './page-meta-service';
import { pageUrl } from './site-origin';

/** Sets the title and, from the same place, the address of the page after every navigation. */
@Injectable({ providedIn: 'root' })
export class PageTitleStrategy extends TitleStrategy {
  private readonly title: Title = inject(Title);
  private readonly pageMeta: PageMetaService = inject(PageMetaService);

  override updateTitle(state: RouterStateSnapshot): void {
    const title: string = this.buildTitle(state) ?? this.title.getTitle();
    this.title.setTitle(title);
    let route: ActivatedRouteSnapshot = state.root;
    while (route.firstChild !== null) {
      route = route.firstChild;
    }
    this.pageMeta.setAddress(route.data['missing'] === true ? null : pageUrl(state.url), title);
  }
}
