# Frontend Guidance Overview

This document gives a short overview of the backend for the Angular guidance meeting.

A DTO (**Data Transfer Object**) defines the data exchanged between the Angular frontend and Spring backend. The TypeScript interfaces below represent the existing Java request and response DTOs.

## 1. User flows

- **Register and login**  
  `Register → Login → User details and session cookie`

- **Browse resources**  
  `Resource overview → Resource details`

- **Create a booking**  
  `Resource details → Check availability → Create booking`

- **Manage personal bookings**  
  `My bookings → Upcoming/previous bookings → Cancel booking`

- **Manage resources as administrator**  
  `Admin overview → Create/update resource → Activate/deactivate`

- **Manage bookings as administrator**  
  `Select resource → View bookings → Cancel booking`

---

## 2. Backend endpoint overview

| Feature | Endpoint | Access | Request | Response |
|---|---|---|---|---|
| Register | `POST /api/auth/register` | Public | `CreateUserRequest` | Empty — `201` |
| Login | `POST /api/auth/login` | Public | `LoginRequest` | `UserDetailsResponse` |
| List resources | `GET /api/resources` | Authenticated | Filters, pagination and sorting | `Page<ResourceResponse>` |
| Resource details | `GET /api/resource/{id}` | Authenticated | Resource ID | `DetailedResourceResponse` |
| Create resource | `POST /api/admin/resources` | ADMIN | `CreateResourceRequest` | `DetailedResourceResponse` — `201` |
| List inactive resources | `GET /api/resources/inactive` | ADMIN | Filters, pagination and sorting | `Page<ResourceResponse>` |
| Update resource | `PUT /api/admin/resource/{id}` | ADMIN | `CreateResourceRequest` | `DetailedResourceResponse` |
| Change resource status | `PATCH /api/admin/resource/{id}/status` | ADMIN | `UpdateStatusRequest` | Empty |
| Check availability | `GET /api/booking/availability/{resourceId}` | Authenticated | Resource ID, start time and end time | `AvailabilityResponse` |
| Create booking | `POST /api/booking` | Authenticated | `CreateBookingRequest` | Empty — `201` |
| View my bookings | `GET /api/booking/me` | Authenticated | Period and pagination | `Page<UserBookingDetailsResponse>` |
| View resource bookings | `GET /api/booking/admin/{resourceId}/bookings` | ADMIN | Resource ID, period and pagination | `Page<ResourceBookingDetailsResponse>` |
| Cancel booking | `DELETE /api/booking/{bookingId}` | Owner or ADMIN | Booking ID | Empty — `204` |

---