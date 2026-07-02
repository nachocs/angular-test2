import { AsyncPipe, NgFor } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import {
  ApplicationConfig,
  EnvironmentProviders,
  isDevMode,
  provideZoneChangeDetection,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatPaginatorModule } from '@angular/material/paginator';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState, provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { PhotosEffects } from './+state/photos.effects';
import * as fromPhotos from './+state/photos.reducer';
import { appRoutes } from './app.routes';

function devtoolsProviders(): EnvironmentProviders[] {
  if (!isDevMode()) {
    return [];
  }
  return [
    provideStoreDevtools({
      maxAge: 25,
      logOnly: false,
      autoPause: true,
      trace: false,
      traceLimit: 75,
      connectInZone: true,
    }),
  ];
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideEffects(PhotosEffects),
    provideState(fromPhotos.PHOTOS_FEATURE_KEY, fromPhotos.photosReducer),
    provideEffects(),
    provideStore(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(appRoutes),
    provideHttpClient(),
    provideAnimations(),
    ...devtoolsProviders(),
    {
      provide: NgFor,
      useClass: NgFor,
    },
    {
      provide: AsyncPipe,
      useClass: AsyncPipe,
    },
    { provide: MatButtonModule },
    { provide: MatCardModule },
    { provide: MatPaginatorModule },
  ],
};
