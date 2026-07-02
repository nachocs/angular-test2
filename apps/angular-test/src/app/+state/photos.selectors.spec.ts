import { PhotosEntity } from './photos.models';
import {
  PhotosPartialState,
  initialPhotosState,
  photosAdapter,
} from './photos.reducer';
import * as PhotosSelectors from './photos.selectors';

describe('Photos Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const createPhotosEntity = (guid: string, name = '') =>
    ({
      guid,
      name: name || `name-${guid}`,
      createdAt: '2024-01-01T00:00:00.000Z',
      from: 'test-user',
      id: guid,
    } as any as PhotosEntity);

  let state: PhotosPartialState;

  beforeEach(() => {
    state = {
      photos: photosAdapter.setAll(
        [
          createPhotosEntity('PRODUCT-AAA'),
          createPhotosEntity('PRODUCT-BBB'),
          createPhotosEntity('PRODUCT-CCC'),
        ],
        {
          ...initialPhotosState,
          selectedId: 'PRODUCT-BBB',
          error: ERROR_MSG,
          loaded: true,
        }
      ),
    };
  });

  describe('Photos Selectors', () => {
    it('selectAllPhotos() should return the list of Photos', () => {
      const results = PhotosSelectors.selectAllPhotos(state);

      expect(results.length).toBe(3);
      expect((results[1] as any).id).toBe('PRODUCT-BBB');
    });

    it('selectEntity() should return the selected Entity', () => {
      const result = PhotosSelectors.selectEntity(state) as any;

      expect(result.id).toBe('PRODUCT-BBB');
    });

    it('selectPhotosLoaded() should return the current "loaded" status', () => {
      const result = PhotosSelectors.selectPhotosLoaded(state);

      expect(result).toBe(true);
    });

    it('selectPhotosError() should return the current "error" state', () => {
      const result = PhotosSelectors.selectPhotosError(state);

      expect(result).toBe(ERROR_MSG);
    });

    it('selectSelectedId() should return the selected id', () => {
      const result = PhotosSelectors.selectSelectedId(state);

      expect(result).toBe('PRODUCT-BBB');
    });

    it('selectPhotosEntities() should return entities dictionary', () => {
      const result = PhotosSelectors.selectPhotosEntities(state);

      expect(result['PRODUCT-AAA']).toBeDefined();
      expect(result['PRODUCT-BBB']).toBeDefined();
      expect(result['PRODUCT-CCC']).toBeDefined();
    });

    it('selectEntity() should return undefined when no selectedId', () => {
      state = {
        photos: photosAdapter.setAll(
          [createPhotosEntity('PRODUCT-AAA')],
          { ...initialPhotosState, loaded: true }
        ),
      };

      const result = PhotosSelectors.selectEntity(state);

      expect(result).toBeUndefined();
    });
  });
});
