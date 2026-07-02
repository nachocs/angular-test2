import { Action } from '@ngrx/store';

import * as PhotosActions from './photos.actions';
import { PhotosEntity } from './photos.models';
import {
  PhotosState,
  initialPhotosState,
  photosReducer,
} from './photos.reducer';

describe('Photos Reducer', () => {
  const createPhotosEntity = (guid: string, name = ''): PhotosEntity =>
    ({
      guid,
      name: name || `name-${guid}`,
      createdAt: '2024-01-01T00:00:00.000Z',
      from: 'test-user',
      id: guid,
    } as any);

  describe('valid Photos actions', () => {
    it('loadPhotosSuccess should return the list of known Photos', () => {
      const photos = [
        createPhotosEntity('PRODUCT-AAA'),
        createPhotosEntity('PRODUCT-zzz'),
      ];
      const action = PhotosActions.loadPhotosSuccess({ photos });

      const result: PhotosState = photosReducer(initialPhotosState, action);

      expect(result.loaded).toBe(true);
      expect(result.ids.length).toBe(2);
    });

    it('initPhotos should reset loaded and error state', () => {
      const loadedState: PhotosState = {
        ...initialPhotosState,
        loaded: true,
        error: 'some error',
      };
      const action = PhotosActions.initPhotos();

      const result: PhotosState = photosReducer(loadedState, action);

      expect(result.loaded).toBe(false);
      expect(result.error).toBeNull();
    });

    it('loadPhotosFailure should set error state', () => {
      const error = 'Failed to load photos';
      const action = PhotosActions.loadPhotosFailure({ error });

      const result: PhotosState = photosReducer(initialPhotosState, action);

      expect(result.error).toBe(error);
    });
  });

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = photosReducer(initialPhotosState, action);

      expect(result).toBe(initialPhotosState);
    });
  });
});
