export type BookingPeriod = 'UPCOMING' | 'PREVIOUS';

export interface AvailabilityResponse {
  available: boolean;
}

export interface CreateBookingRequest {
  resourceId: string;
  startTime: string;
  endTime: string;
  bookingDescription: string;
}

export interface UserBookingDetailsResponse {
  bookingId: string;
  resourceId: string;
  resourceName: string;
  startTime: string;
  endTime: string;
  bookingDescription: string;
}

export interface ResourceBookingDetailsResponse {
  bookingId: string;
  userId: string;
  userEmail: string;
  startTime: string;
  endTime: string;
  bookingDescription: string;
}

export interface BookingListItem {
  id: string;
  resourceId?: string;
  resourceName?: string;
  resourceType?: string;
  resourceLocation?: string;
  userId?: string;
  userEmail?: string;
  startTime: string;
  endTime: string;
  bookingDescription: string;
  period: BookingPeriod;
}

export type BookingViewMode =
  | { type: 'MY_BOOKINGS' }
  | { type: 'RESOURCE_BOOKINGS'; resourceId: string };

export interface BookingPageState {
  page: number;
  totalPages: number;
}
