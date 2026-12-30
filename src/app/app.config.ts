import { INQUIRY_ENDPOINT } from '../services/inquiry.service';
import { siteConfig } from './site.config';
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, withInMemoryScrolling, withHashLocation } from '@angular/router';
import { routes } from './app.routes';
import { embeddedNavigation, standaloneFile } from './preview-navigation';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    {
      provide: INQUIRY_ENDPOINT,
      useFactory: () =>
        standaloneFile
          ? null
          : (siteConfig.inquiryEndpoint ??
            (typeof document !== 'undefined' && document.documentElement.hasAttribute('data-inbox')
              ? '/api/inquiries'
              : null)),
    },
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      ...(standaloneFile ? [withHashLocation()] : []),
    ),
    ...embeddedNavigation,
  ],
};
