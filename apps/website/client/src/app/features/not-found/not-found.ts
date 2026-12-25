import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageMetaService } from '../../core/services/page-meta.service';
import { PageHeader } from '../../shared/ui/page-header/page-header';

const DESCRIPTION: string = 'Strona o tym adresie nie istnieje albo została przeniesiona.';

@Component({
  selector: 'uv-not-found',
  imports: [PageHeader, RouterLink],
  template: `
    <uv-page-header
      eyebrow="Błąd 404"
      title="Nie znaleziono strony"
      [lead]="description"
      image="images/workshop-ultrasound.webp"
    >
      <div class="actions">
        <a class="uv-button uv-button--primary uv-button--lg" routerLink="/kursy">Zobacz kursy</a>
        <a class="home" routerLink="/">Strona główna</a>
      </div>
    </uv-page-header>
  `,
  styles: `
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem 1.5rem;
      align-items: center;
      margin-top: 1.75rem;
    }
    .home {
      color: #fff;
      padding-block: 0.625rem;
      font-weight: 550;
    }

    :focus-visible {
      outline-color: var(--uv-color-sky);
    }
  `,
})
export class NotFound {
  protected readonly description: string = DESCRIPTION;

  constructor() {
    inject(PageMetaService).setDescription(DESCRIPTION);
  }
}
