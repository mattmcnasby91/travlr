import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { Trip } from '../../models/trip';
import { TripDataService } from '../../services/trip-data.service';
import { TripCardComponent } from '../trip-card/trip-card';

@Component({
  selector: 'app-trips',
  standalone: true,
  imports: [CommonModule, TripCardComponent, RouterModule],
  templateUrl: './trips.html',
  styleUrls: ['./trips.css']
})
export class TripsComponent implements OnInit {

  trips: Trip[] = [];
  error = '';

  constructor(private tripService: TripDataService) { }

  ngOnInit(): void {
    this.getTrips();

    // listen for add/update/delete
    this.tripService.tripsUpdated$.subscribe(() => {
      this.getTrips();
    });
  }

  getTrips(): void {
    this.tripService.getTrips().subscribe({
      next: (data: Trip[]) => {
        this.trips = data;
        this.error = '';
      },
      error: () => this.error = 'Unable to load trips'
    });
  }
}
