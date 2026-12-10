import {Component, computed, input, output} from '@angular/core';
import {Pagination} from '../../shared/pagination/pagination';
import {BookingListItem} from '../booking.models';
import {BookingDatePipe} from '../../shared/booking-date.pipe';

@Component({
  imports: [Pagination, BookingDatePipe],
  selector: 'app-booking-list',
  styleUrl: './booking-list.scss',
  templateUrl: './booking-list.html',
})
export class BookingList {
  readonly bookings = input<BookingListItem[]>([]);
  readonly selectedId = input<string | null>(null);
  readonly loading = input(false);
  readonly error = input<string | null>(null);
  readonly page = input(0);
  readonly totalPages = input(1);

  readonly hasMultiplePages = computed(() => this.totalPages() > 1);

  readonly bookingSelected = output<string>();
  readonly previousPage = output<void>();
  readonly nextPage = output<void>();
}