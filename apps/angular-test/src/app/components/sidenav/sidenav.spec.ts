import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MediaMatcher } from '@angular/cdk/layout';
import { provideAnimations } from '@angular/platform-browser/animations';
import { SidenavComponent } from './sidenav';

describe('SidenavComponent', () => {
  let component: SidenavComponent;
  let fixture: ComponentFixture<SidenavComponent>;
  let mockMediaMatcher: jest.Mocked<MediaMatcher>;
  let mockMediaQueryList: any;

  beforeEach(async () => {
    mockMediaQueryList = {
      matches: false,
      media: '(max-width: 600px)',
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
      onchange: null,
    };

    mockMediaMatcher = {
      matchMedia: jest.fn().mockReturnValue(mockMediaQueryList),
    } as any;

    await TestBed.configureTestingModule({
      imports: [SidenavComponent],
      providers: [
        { provide: MediaMatcher, useValue: mockMediaMatcher },
        provideAnimations(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SidenavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize mobileQuery using MediaMatcher', () => {
    expect(mockMediaMatcher.matchMedia).toHaveBeenCalledWith(
      '(max-width: 600px)'
    );
    expect(component.mobileQuery).toBe(mockMediaQueryList);
  });

  it('should add a listener to mobileQuery on creation', () => {
    expect(mockMediaQueryList.addListener).toHaveBeenCalled();
  });

  it('should remove listener on destroy', () => {
    component.ngOnDestroy();
    expect(mockMediaQueryList.removeListener).toHaveBeenCalled();
  });

  it('should have fillerNav with Home and About', () => {
    expect(component.fillerNav).toEqual(['Home', 'About']);
  });

  it('should apply mobile class when mobileQuery matches', () => {
    mockMediaQueryList.matches = true;
    fixture.detectChanges();

    const container = fixture.nativeElement.querySelector('.example-container');
    expect(container.classList.contains('example-is-mobile')).toBe(true);
  });

  it('should not apply mobile class when mobileQuery does not match', () => {
    mockMediaQueryList.matches = false;
    fixture.detectChanges();

    const container = fixture.nativeElement.querySelector('.example-container');
    expect(container.classList.contains('example-is-mobile')).toBe(false);
  });

  it('should render navigation items', () => {
    const navItems = fixture.nativeElement.querySelectorAll('a[mat-list-item]');
    expect(navItems.length).toBe(2);
    expect(navItems[0].textContent).toContain('Home');
    expect(navItems[1].textContent).toContain('About');
  });
});
