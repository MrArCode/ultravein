import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { fileUrl, siteOrigin } from './site-origin';

/** 1200 x 630 px and JPG, because not every application shows WebP in a shared link. */
const SHARE_IMAGE: string = 'images/share.jpg';
const STRUCTURED_DATA_ID: string = 'structured-data';

/** A schema.org description of the page, written to the page as JSON-LD. */
export type StructuredData = Readonly<Record<string, unknown>>;

/** Sets page-level metadata. Tags are replaced, never added twice, so it is safe on every navigation. */
@Injectable({ providedIn: 'root' })
export class PageMetaService {
  private readonly meta: Meta = inject(Meta);
  private readonly document: Document = inject(DOCUMENT);

  /** Called once by every page; the structured data of the page before is removed. */
  setDescription(description: string, structuredData?: StructuredData): void {
    this.meta.updateTag({ name: 'description', content: description });
    if (siteOrigin === '') {
      return;
    }
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: fileUrl(SHARE_IMAGE) });
    this.setStructuredData(structuredData);
  }

  /** Address and title of the page; null marks a page that search engines should leave out. */
  setAddress(url: string | null, title: string): void {
    if (siteOrigin === '' || url === null) {
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
      this.document.head.querySelector('link[rel="canonical"]')?.remove();
      this.meta.removeTag('property="og:url"');
      return;
    }
    this.meta.removeTag('name="robots"');
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:locale', content: 'pl_PL' });
    this.meta.updateTag({ property: 'og:site_name', content: 'UltraVein' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.setCanonical(url);
  }

  private setCanonical(url: string): void {
    let link: HTMLLinkElement | null = this.document.head.querySelector('link[rel="canonical"]');
    if (link === null) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setStructuredData(data: StructuredData | undefined): void {
    let script: HTMLElement | null = this.document.getElementById(STRUCTURED_DATA_ID);
    if (data === undefined) {
      script?.remove();
      return;
    }
    if (script === null) {
      script = this.document.createElement('script');
      script.id = STRUCTURED_DATA_ID;
      script.setAttribute('type', 'application/ld+json');
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  }
}
