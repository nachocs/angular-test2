import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { Observable, of, throwError } from 'rxjs';

import { HttpClientTestingModule } from '@angular/common/http/testing';
import { LoadPhotosService } from '../services/load-photos.service';
import * as PhotosActions from './photos.actions';
import { PhotosEffects } from './photos.effects';

describe('PhotosEffects', () => {
  let actions$: Observable<Action>;
  let effects: PhotosEffects;
  let service: jest.Mocked<LoadPhotosService>;

  beforeEach(() => {
    const serviceMock = {
      getAll: jest.fn(),
      postMessage: jest.fn(),
      restPost: jest.fn(),
      handleMap: jest.fn(),
      handleError: jest.fn(),
    };

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        PhotosEffects,
        provideMockActions(() => actions$),
        { provide: LoadPhotosService, useValue: serviceMock },
      ],
    });

    effects = TestBed.inject(PhotosEffects);
    service = TestBed.inject(
      LoadPhotosService
    ) as jest.Mocked<LoadPhotosService>;
  });

  describe('init$', () => {
    it('should dispatch loadPhotosSuccess on successful API call', (done) => {
      const photos = [
        {
          guid: '1',
          name: 'Photo 1',
          createdAt: '2024-01-01',
          from: 'user1',
          id: '1',
        },
        {
          guid: '2',
          name: 'Photo 2',
          createdAt: '2024-01-02',
          from: 'user2',
          id: '2',
        },
      ];

      service.getAll.mockReturnValue(of(photos));
      actions$ = of(PhotosActions.initPhotos());

      effects.init$.subscribe((action) => {
        expect(action).toEqual(
          PhotosActions.loadPhotosSuccess({ photos: photos as any })
        );
        done();
      });
    });

    it('should dispatch loadPhotosFailure on API error', (done) => {
      const error = new Error('Network error');

      service.getAll.mockReturnValue(throwError(() => error));
      actions$ = of(PhotosActions.initPhotos());

      effects.init$.subscribe((action) => {
        expect(action).toEqual(
          PhotosActions.loadPhotosFailure({ error })
        );
        done();
      });
    });

    it('should call service.getAll when initPhotos action is dispatched', () => {
      const photos: any[] = [];
      service.getAll.mockReturnValue(of(photos));
      actions$ = of(PhotosActions.initPhotos());

      effects.init$.subscribe();

      expect(service.getAll).toHaveBeenCalled();
    });
  });
});
