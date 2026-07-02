import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { LoadPhotosService } from '../services/load-photos.service';
import * as PhotosActions from './photos.actions';

@Injectable()
export class PhotosEffects {
  constructor(
    private actions$: Actions,
    private service: LoadPhotosService
  ) {}

  init$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PhotosActions.initPhotos),
      switchMap(() =>
        this.service.getAll().pipe(
          map((photos) => PhotosActions.loadPhotosSuccess({ photos })),
          catchError((error) => {
            console.error('[PhotosEffects] Load failed:', error);
            return of(
              PhotosActions.loadPhotosFailure({
                error: error?.message || 'Failed to load photos',
              })
            );
          })
        )
      )
    )
  );
}
