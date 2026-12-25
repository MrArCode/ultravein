import { TestBed } from '@angular/core/testing';
import { COMPANY } from './company';
import { COMPANY_STRUCTURED_DATA } from './company-structured-data';
import { PageMetaService } from './page-meta-service';

describe('PageMetaService', () => {
  const selector: string = 'script[type="application/ld+json"]';

  it('setDescription_WhenPageDescribesTheCompany_WritesItOnceWithTheRealAddress', () => {
    // arrange
    const service: PageMetaService = TestBed.inject(PageMetaService);

    // act
    service.setDescription('Opis', COMPANY_STRUCTURED_DATA);
    service.setDescription('Opis', COMPANY_STRUCTURED_DATA);
    const scripts: NodeListOf<Element> = document.head.querySelectorAll(selector);
    const [company]: Record<string, unknown>[] = JSON.parse(scripts[0].textContent)['@graph'];

    // assert
    expect(scripts).toHaveLength(1);
    expect(company['legalName']).toBe(COMPANY.name);
    expect(company['address']).toMatchObject({
      postalCode: '00-682',
      addressLocality: 'Warszawa',
    });
  });

  it('setDescription_WhenNextPageHasNoCompanyData_RemovesIt', () => {
    // arrange
    const service: PageMetaService = TestBed.inject(PageMetaService);
    service.setDescription('Strona główna', COMPANY_STRUCTURED_DATA);

    // act
    service.setDescription('Kursy');

    // assert
    expect(document.head.querySelector(selector)).toBeNull();
    expect(
      document.head.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.content,
    ).toBe('Kursy');
  });
});
