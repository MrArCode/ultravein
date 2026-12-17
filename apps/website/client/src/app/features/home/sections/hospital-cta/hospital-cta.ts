import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY, CompanyInfo } from '../../../../core/data/company.data';
import { Icon } from '../../../../shared/ui/icon/icon';

@Component({
  selector: 'uv-hospital-cta',
  imports: [Icon, NgOptimizedImage, RouterLink],
  templateUrl: './hospital-cta.html',
  styleUrl: './hospital-cta.scss',
})
export class HospitalCta {
  protected readonly company: CompanyInfo = COMPANY;
}
