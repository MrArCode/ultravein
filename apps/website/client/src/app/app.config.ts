import {
  LocationStrategy,
  registerLocaleData,
  TrailingSlashPathLocationStrategy,
} from '@angular/common';
import localePl from '@angular/common/locales/pl';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import {
  provideRouter,
  TitleStrategy,
  withComponentInputBinding,
  withInMemoryScrolling,
} from '@angular/router';
import { PageTitleStrategy } from './core/page-title-strategy';
import { providePolishTypography } from './core/typography/provide-polish-typography';
import { routes } from './app.routes';

// Polish formats for dates (e.g. "sobota", "lis 2026") in templates.
registerLocaleData(localePl);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
    provideClientHydration(),
    providePolishTypography(),
    { provide: LOCALE_ID, useValue: 'pl' },
    { provide: TitleStrategy, useExisting: PageTitleStrategy },
    { provide: LocationStrategy, useExisting: TrailingSlashPathLocationStrategy },
  ],
};
