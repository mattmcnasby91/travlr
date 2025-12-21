import { Routes } from '@angular/router';
import { TripListingComponent } from './trip-listing/trip-listing.component';
import { TripAddComponent } from './components/trip-add/trip-add';
import { LoginComponent } from './components/login/login';

export const routes: Routes = [
  { path: '', component: TripListingComponent },
  { path: 'add-trip', component: TripAddComponent }
];
