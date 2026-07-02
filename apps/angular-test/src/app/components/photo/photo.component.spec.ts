import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhotosEntity } from '../../+state/photos.models';
import { PhotoComponent } from './photo.component';

describe('PhotoComponent', () => {
  let component: PhotoComponent;
  let fixture: ComponentFixture<PhotoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhotoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PhotoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a default empty photo input', () => {
    expect(component.photo).toBeDefined();
  });

  it('should accept a photo input', () => {
    const testPhoto: PhotosEntity = {
      guid: '123',
      name: 'Test Photo',
      createdAt: '2024-01-01T00:00:00.000Z',
      from: 'test-user',
    };

    component.photo = testPhoto;
    fixture.detectChanges();

    expect(component.photo).toEqual(testPhoto);
    expect(component.photo.name).toBe('Test Photo');
    expect(component.photo.guid).toBe('123');
    expect(component.photo.from).toBe('test-user');
  });

  it('should render photo name in the template', () => {
    const testPhoto: PhotosEntity = {
      guid: '456',
      name: 'Rendered Photo',
      createdAt: '2024-06-15T12:00:00.000Z',
      from: 'another-user',
    };

    component.photo = testPhoto;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Rendered Photo');
  });

  it('should apply bot-card class when from is not User', () => {
    const testPhoto: PhotosEntity = {
      guid: '789',
      name: 'Bot Message',
      createdAt: '2024-06-15T12:00:00.000Z',
      from: 'Bot',
    };

    component.photo = testPhoto;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.bot-card')).toBeTruthy();
    expect(compiled.querySelector('.bot-view')).toBeTruthy();
  });

  it('should apply user-card class when from is User', () => {
    const testPhoto: PhotosEntity = {
      guid: '101',
      name: 'User Message',
      createdAt: '2024-06-15T12:00:00.000Z',
      from: 'User',
    };

    component.photo = testPhoto;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.user-card')).toBeTruthy();
    expect(compiled.querySelector('.user-view')).toBeTruthy();
  });
});
