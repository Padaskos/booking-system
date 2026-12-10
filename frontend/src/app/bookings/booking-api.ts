import {HttpClient, HttpContext, HttpParams} from '@angular/common/http';
import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {
  AvailabilityResponse,
  BookingPeriod,
  CreateBookingRequest,
  ResourceBookingDetailsResponse,
  UserBookingDetailsResponse,
} from './booking.models';
import {PageResponse as GenericPageResponse} from '../resources/resource.models';

@Injectable({
  providedIn: 'root',
})
export class BookingApi {
  private readonly http = inject(HttpClient);

  getMyBookings(
    period: BookingPeriod,
    page: number,
    size: number
  ): Observable<GenericPageResponse<UserBookingDetailsResponse>> {
    const params = this.buildParams(period, page, size);
    return this.http.get<GenericPageResponse<UserBookingDetailsResponse>>(
      '/api/booking/me',
      { params }
    );
  }

  getResourceBookings(
    resourceId: string,
    period: BookingPeriod,
    page: number,
    size: number
  ): Observable<GenericPageResponse<ResourceBookingDetailsResponse>> {
    const params = this.buildParams(period, page, size);
    return this.http.get<GenericPageResponse<ResourceBookingDetailsResponse>>(
      `/api/booking/admin/${resourceId}/bookings`,
      { params }
    );
  }

  checkAvailability(
    resourceId: string,
    startTime: string,
    endTime: string
  ): Observable<AvailabilityResponse> {
    const params = new HttpParams()
      .set('resourceId', resourceId)
      .set('startTime', startTime)
      .set('endTime', endTime);
    return this.http.get<AvailabilityResponse>(
      '/api/booking/availability',
      { params }
    );
  }

  createBooking(request: CreateBookingRequest, context?: HttpContext): Observable<void> {
    return this.http.post<void>('/api/booking', request, { context });
  }

  cancelBooking(bookingId: string): Observable<void> {
    return this.http.delete<void>(`/api/booking/${bookingId}`);
  }

  private buildParams(
    period: BookingPeriod,
    page: number,
    size: number
  ): HttpParams {
    return new HttpParams()
      .set('period', period)
      .set('page', page.toString())
      .set('size', size.toString());
  }
}
