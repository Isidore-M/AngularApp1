import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfileComponent } from './profile'; // <-- your component class

describe('ProfileComponent', () => {
  let component: ProfileComponent;  // <-- component class
  let fixture: ComponentFixture<ProfileComponent>; // <-- component class

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProfileComponent]  // <-- use declarations for normal components
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
