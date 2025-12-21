import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Trip } from '../../models/trip';
import { TripDataService } from '../../services/trip-data.service';

@Component({
  selector: 'app-trip-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trip-add.html',
  styleUrls: ['./trip-add.css']
})
export class TripAddComponent {

  trip: Trip = {
    code: '',
    name: '',
    length: 0,
    start: '',
    resort: '',
    perPerson: 0,
    image: '',
    description: ''
  };

  constructor(
    private tripService: TripDataService,
    private router: Router
  ) { }

  onSubmit(): void {
    this.tripService.addTrip(this.trip).subscribe({
      next: () => {
        // Notify the Trips component to reload the list
        this.tripService.notifyTripsUpdated();

        // Navigate back to the trips list
        this.router.navigate(['/trips']);
      },
      error: () => {
        alert('Failed to add trip');
      }
    });
  }
}
