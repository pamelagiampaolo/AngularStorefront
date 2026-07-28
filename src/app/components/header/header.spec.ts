import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Header } from './header';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the store icon in a disabled home button', () => {
    const homeButton = fixture.nativeElement.querySelector('.site-header__button--store');
    const storeIcon = homeButton?.querySelector('.site-header__icon');

    expect(homeButton).toBeTruthy();
    expect(homeButton.disabled).toBe(true);
    expect(storeIcon).toBeTruthy();
    expect(storeIcon.closest('a')).toBeNull();
    expect(fixture.nativeElement.querySelector('a[href="/"]')).toBeNull();
  });
});
