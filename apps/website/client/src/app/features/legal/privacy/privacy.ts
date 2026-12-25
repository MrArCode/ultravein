import { Component, inject } from '@angular/core';
import { COMPANY, CompanyInfo } from '../../../core/company';
import { PageMetaService } from '../../../core/page-meta-service';
import { PageHeader } from '../../../shared/page-header/page-header';

@Component({
  selector: 'uv-privacy',
  imports: [PageHeader],
  templateUrl: './privacy.html',
})
export class Privacy {
  protected readonly company: CompanyInfo = COMPANY;

  constructor() {
    inject(PageMetaService).setDescription('Polityka prywatności serwisu UltraVein.');
  }
}
