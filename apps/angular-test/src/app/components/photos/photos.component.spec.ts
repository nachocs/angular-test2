import { ComponentFixture, TestBed } from '@angular/core/testing';

import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideEffects } from '@ngrx/effects';
import { Store, provideStore } from '@ngrx/store';
import { of } from 'rxjs';
import { LoadPhotosService } from '../../services/load-photos.service';
import { PhotosComponent } from './photos.component';

describe('PhotosComponent', () => {
  let component: PhotosComponent;
  let fixture: ComponentFixture<PhotosComponent>;
  let store: Store;
  let service: LoadPhotosService;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhotosComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideStore(),
        provideEffects(),
        provideAnimations(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PhotosComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(Store);
    service = TestBed.inject(LoadPhotosService);
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize submitForm with a message control', () => {
    expect(component.submitForm).toBeDefined();
    expect(component.submitForm.get('message')).toBeDefined();
    expect(component.submitForm.get('message')?.value).toBe('');
  });

  it('should dispatch initPhotos on ngOnInit', () => {
    const dispatchSpy = jest.spyOn(store, 'dispatch');
    component.ngOnInit();

    expect(dispatchSpy).toHaveBeenCalled();
  });

  it('should initialize photos as empty array', () => {
    expect(component.photos).toEqual([]);
  });

  it('should call postMessage and dispatch initPhotos on submit', () => {
    const mockResponse = [
      { guid: '1', name: 'msg', createdAt: '2024-01-01', from: 'user', id: '1' },
    ];
    const serviceSpy = jest
      .spyOn(service, 'postMessage')
      .mockReturnValue(of(mockResponse));
    const dispatchSpy = jest.spyOn(store, 'dispatch');

    component.submitForm.setValue({ message: 'Hello' });
    component.onSubmit();

    expect(serviceSpy).toHaveBeenCalledWith('Hello');
    expect(dispatchSpy).toHaveBeenCalled();
  });

  it('should reset form after successful submit', () => {
    jest.spyOn(service, 'postMessage').mockReturnValue(of([]));

    component.submitForm.setValue({ message: 'Test message' });
    component.onSubmit();

    expect(component.submitForm.get('message')?.value).toBeNull();
  });
});
