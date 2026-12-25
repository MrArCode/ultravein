import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { COMPANY } from '../../../../core/data/company.data';
import { HospitalCta } from './hospital-cta';

describe('HospitalCta', () => {
  it('render_WhenPlanningTeamTraining_OffersInquiryAndPhoneLinks', async () => {
    // arrange
    TestBed.configureTestingModule({ imports: [HospitalCta], providers: [provideRouter([])] });

    // act
    const fixture: ComponentFixture<HospitalCta> = TestBed.createComponent(HospitalCta);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement as HTMLElement;

    // assert
    expect(element.querySelector('a[href="/dla-placowek#zapytanie"]')).not.toBeNull();
    expect(element.querySelector('.cta__phone')?.getAttribute('href')).toBe(COMPANY.phoneHref);
  });
});
