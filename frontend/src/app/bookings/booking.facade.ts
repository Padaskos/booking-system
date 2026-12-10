import {computed, effect, inject, Injectable, signal} from '@angular/core';
import {Observable} from 'rxjs';
import {BookingListItem, BookingPeriod, BookingViewMode} from './booking.models';
import {BookingApi} from './booking-api';
import {PageResponse} from '../resources/resource.models';
import {ToastService, ToastState} from '../shared/toast/toast.service';

@Injectable({
  providedIn: 'root',
})
export class BookingFacade {
  private readonly bookingApi = inject(BookingApi);
  private readonly toastService = inject(ToastService);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  private readonly bookingsSignal = signal<BookingListItem[]>([]);
  private readonly selectedIdSignal = signal<string | null>(null);

  readonly viewMode = signal<BookingViewMode>({ type: 'MY_BOOKINGS' });
  readonly period = signal<BookingPeriod>('UPCOMING');

  readonly pageNumber = signal(0);
  readonly totalPages = signal(1);

  constructor() {
    effect(() => {
      const mode = this.viewMode();
      const period = this.period();
      const pageNumber = this.pageNumber();
      this.loadBookings(mode, period, pageNumber);
    });
  }

  private loadBookings(mode: BookingViewMode, period: BookingPeriod, page: number): void {
    this.loading.set(true);
    this.error.set(null);

    const obs$: Observable<PageResponse<any>> = mode.type === 'RESOURCE_BOOKINGS'
      ? this.bookingApi.getResourceBookings(mode.resourceId, period, page, 10)
      : this.bookingApi.getMyBookings(period, page, 10);

    obs$.subscribe({
      next: (response: PageResponse<any>) => {
        this.bookingsSignal.set(
          response.content.map((b: any): BookingListItem => {
            if (mode.type === 'RESOURCE_BOOKINGS') {
              return {
                id: b.bookingId,
                resourceId: mode.resourceId,
                userId: b.userId,
                userEmail: b.userEmail,
                startTime: b.startTime,
                endTime: b.endTime,
                bookingDescription: b.bookingDescription,
                period: period,
              };
            } else {
              return {
                id: b.bookingId,
                resourceId: b.resourceId,
                resourceName: b.resourceName,
                startTime: b.startTime,
                endTime: b.endTime,
                bookingDescription: b.bookingDescription,
                period: period,
              };
            }
          })
        );
        this.totalPages.set(response.totalPages);
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.loading.set(false);
      },
    });
  }

  readonly bookings = computed(() => {
    const period = this.period();
    return this.bookingsSignal().filter(booking => booking.period === period);
  });

  readonly selectedBooking = computed(() => {
    const selectedId = this.selectedIdSignal();
    if (!selectedId) {
      return null;
    }
    return this.bookingsSignal().find(booking => booking.id === selectedId) ?? null;
  });

  readonly selectedId = this.selectedIdSignal.asReadonly();

  setMyBookingsMode(): void {
    this.viewMode.set({ type: 'MY_BOOKINGS' });
    this.clearSelection();
    this.pageNumber.set(0);
  }

  setResourceBookingsMode(resourceId: string): void {
    this.viewMode.set({ type: 'RESOURCE_BOOKINGS', resourceId });
    this.clearSelection();
    this.pageNumber.set(0);
  }

  selectBooking(id: string): void {
    this.selectedIdSignal.set(id);
  }

  clearSelection(): void {
    this.selectedIdSignal.set(null);
  }

  setPeriod(period: BookingPeriod): void {
    this.period.set(period);
    this.clearSelection();
    this.pageNumber.set(0);
  }

  nextPage(): void {
    this.pageNumber.update(page => Math.min(page + 1, this.totalPages() - 1));
  }

  previousPage(): void {
    this.pageNumber.update(page => Math.max(page - 1, 0));
  }

  cancelBooking(bookingId: string): void {
    this.bookingApi.cancelBooking(bookingId).subscribe({
      next: () => {
        this.clearSelection();
        this.loadBookings(this.viewMode(), this.period(), this.pageNumber());
        this.toastService.show(ToastState.Success, 'Booking cancelled successfully.');
      },
      error: (err: Error) => {
        this.error.set(err.message);
      },
    });
  }
}
