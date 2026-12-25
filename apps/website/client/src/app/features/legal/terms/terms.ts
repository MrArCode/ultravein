import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY, CompanyInfo } from '../../../core/company';
import { PageMetaService } from '../../../core/page-meta-service';
import { PageHeader } from '../../../shared/page-header/page-header';

@Component({
  selector: 'uv-terms',
  imports: [PageHeader, RouterLink],
  templateUrl: './terms.html',
  styleUrl: './terms.scss',
})
export class Terms {
  protected readonly company: CompanyInfo = COMPANY;

  constructor() {
    inject(PageMetaService).setDescription(
      'Warunki uczestnictwa w kursach UltraVein: zgłoszenie, płatność i zasady rezygnacji.',
    );
  }
}
