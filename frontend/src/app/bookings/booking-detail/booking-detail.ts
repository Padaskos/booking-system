import {Component, inject, input, OnDestroy, output, signal} from '@angular/core';
import {Text} from '../../core/i18n/text';
import {BookingListItem} from '../booking.models';
import {BookingDatePipe} from '../../shared/booking-date.pipe';

@Component({
  selector: 'app-booking-detail',
  imports: [BookingDatePipe],
  styleUrl: './booking-detail.scss',
  templateUrl: './booking-detail.html',
})
export class BookingDetail implements OnDestroy {
  readonly booking = input<BookingListItem | null>(null);
  readonly viewResource = output<string>();
  readonly cancelBooking = output<string>();

  private readonly textService = inject(Text);
  readonly text = this.textService.value;

  readonly confirmingCancel = signal(false);
  private cancelTimer: ReturnType<typeof setTimeout> | null = null;

  onViewResourceClicked(): void {
    const resourceId = this.booking()?.resourceId;
    if (resourceId) {
      this.viewResource.emit(resourceId);
    }
  }

  onCancelBookingClicked(): void {
    if (this.confirmingCancel()) {
      const bookingId = this.booking()?.id;
      if (bookingId) {
        this.cancelBooking.emit(bookingId);
      }
      this.resetCancelState();
    } else {
      this.confirmingCancel.set(true);
      this.cancelTimer = setTimeout(() => {
        this.resetCancelState();
      }, 3000);
    }
  }

  private resetCancelState(): void {
    this.confirmingCancel.set(false);
    if (this.cancelTimer !== null) {
      clearTimeout(this.cancelTimer);
      this.cancelTimer = null;
    }
  }

  ngOnDestroy(): void {
    this.resetCancelState();
  }
}