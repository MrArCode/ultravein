import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY, CompanyInfo } from '../../../../core/company';
import { Icon } from '../../../../shared/icon';

@Component({
  selector: 'uv-hospital-cta',
  imports: [Icon, RouterLink],
  templateUrl: './hospital-cta.html',
  styleUrl: './hospital-cta.scss',
})
export class HospitalCta {
  protected readonly company: CompanyInfo = COMPANY;
}
