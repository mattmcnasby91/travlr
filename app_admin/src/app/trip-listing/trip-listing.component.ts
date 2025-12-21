import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-listing.component.html',
  styleUrl: './trip-listing.component.css'
})
export class TripListingComponent implements OnInit {

  trips: any[] = [];

  message: string = 'Loading trips...';

  constructor(
    private tripDataService: TripDataService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.getTrips();
  }

  /**
   * Navigate to Add Trip form
   */
  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  /**
   * Retrieve trips from API via service
   */
  private getTrips(): void {
    console.log('Fetching trips from Service...');

    this.tripDataService.getTrips().subscribe({
      next: (data: any[]) => {
        console.log('DATA RECEIVED:', data);

        this.trips = data;

        this.message = data.length > 0
          ? ''
          : 'No trips found in database.';
      },
      error: (err) => {
        console.error('API Error:', err);
        this.message = 'Unable to load trips.';
      }
    });
  }
}
