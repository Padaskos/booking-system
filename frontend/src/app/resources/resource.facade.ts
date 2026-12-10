import {computed, effect, inject, Injectable, signal} from '@angular/core';
import {
  CreateResourceRequest,
  ResourceFilters,
  ResourceStatusFilter,
  ResourceSummary,
  ResourceType
} from './resource.models';
import {HttpErrorResponse} from '@angular/common/http';
import {ResourceApi} from './resource-api';
import {BookingApi} from '../bookings/booking-api';
import {CreateBookingRequest} from '../bookings/booking.models';
import {forkJoin, of} from 'rxjs';
import {ToastService, ToastState} from '../shared/toast/toast.service';

type ResourceViewMode = 'DETAIL' | 'CREATE';

@Injectable({
  providedIn: 'root',
})
export class ResourceFacade {
  private readonly resourceApi = inject(ResourceApi);
  private readonly bookingApi = inject(BookingApi);
  private readonly toastService = inject(ToastService);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  private readonly resourcesSignal = signal<ResourceSummary[]>([]);
  private readonly selectedIdSignal = signal<string | null>(null);
  readonly isCreating = signal(false);

  readonly viewMode = signal<ResourceViewMode>('DETAIL');

  readonly isBookingFormOpen = signal(false);
  readonly isSubmittingBooking = signal(false);

  readonly isEditMode = signal(false);
  readonly isSaving = signal(false);
  readonly updateError = signal<string | null>(null);
  readonly originalResource = signal<ResourceSummary | null>(null);

  constructor() {
    effect(() => {
      const filters = this.filters();
      const pageNumber = this.pageNumber();
      this.loadResources(filters, pageNumber);
    });
  }

  private loadResources(filters: ResourceFilters, page: number): void {
    this.loading.set(true);
    const request =
      filters.status === 'ACTIVE'
        ? this.resourceApi.listResources(filters, page, 10)
        : this.resourceApi.listInactiveResources(filters, page, 10);

    request.subscribe({
      next: (response) => {
        const mappedContent: ResourceSummary[] = response.content.map((r) => ({
          ...r,
          description: r.description ?? '',
          location: r.location ?? '',
          active: filters.status === 'ACTIVE',
        }));
        this.resourcesSignal.set(mappedContent);
        this.totalPages.set(response.totalPages);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.message);
        this.loading.set(false);
      },
    });
  }

  readonly filters = signal<ResourceFilters>({
    type: 'ALL',
    name: '',
    location: '',
    status: 'ACTIVE',
  });

  readonly pageNumber = signal(0);
  readonly totalPages = signal(1);

  readonly resources = computed(() => {
    const filters = this.filters();

    return this.resourcesSignal().filter(resource => {
      const matchesStatus = filters.status === 'ACTIVE' ? resource.active : !resource.active;
      const matchesType = filters.type === 'ALL' || resource.type === filters.type;
      const matchesName = resource.name.toLowerCase().includes(filters.name.toLowerCase());
      const matchesLocation = resource.location
        .toLowerCase()
        .includes(filters.location.toLowerCase());

      return matchesStatus && matchesType && matchesName && matchesLocation;
    });
  });

  readonly selectedResource = computed(() => {
    const selectedId = this.selectedIdSignal();

    if (!selectedId) {
      return null;
    }

    return this.resourcesSignal().find(resource => resource.id === selectedId) ?? null;
  });

  readonly selectedId = this.selectedIdSignal.asReadonly();

  selectResource(id: string): void {
    this.viewMode.set('DETAIL');
    this.closeBookingForm();
    this.isEditMode.set(false);
    this.selectedIdSignal.set(id);
  }

  clearSelection(): void {
    this.closeBookingForm();
    this.isEditMode.set(false);
    this.selectedIdSignal.set(null);
    this.viewMode.set('DETAIL');
  }

  showCreateForm(): void {
    this.selectedIdSignal.set(null);
    this.closeBookingForm();
    this.isEditMode.set(false);
    this.viewMode.set('CREATE');
  }

  openBookingForm(): void {
    if (!this.selectedIdSignal()) {
      return;
    }

    this.isBookingFormOpen.set(true);
  }

  closeBookingForm(): void {
    this.isBookingFormOpen.set(false);
    this.isSubmittingBooking.set(false);
  }

  createBooking(details: Omit<CreateBookingRequest, 'resourceId'>): void {
    const resourceId = this.selectedIdSignal();

    if (!resourceId || this.isSubmittingBooking()) {
      return;
    }

    this.isSubmittingBooking.set(true);
    this.bookingApi.createBooking({ ...details, resourceId }).subscribe({
      next: () => {
        this.closeBookingForm();
        this.toastService.show(ToastState.Success, 'Booking created successfully.');
      },
      error: () => {
        this.isSubmittingBooking.set(false);
      },
    });
  }


  setCreateMode(): void {
    this.selectedIdSignal.set(null);
    this.isCreating.set(true);
  }

  setTypeFilter(type: ResourceType | 'ALL'): void {
    this.filters.update(filters => ({ ...filters, type }));
    this.viewMode.set('DETAIL');
    this.clearSelection();
  }

  setNameSearch(name: string): void {
    this.filters.update(filters => ({ ...filters, name }));
    this.viewMode.set('DETAIL');
    this.clearSelection();
  }

  setLocationSearch(location: string): void {
    this.filters.update(filters => ({ ...filters, location }));
    this.viewMode.set('DETAIL');
    this.clearSelection();
  }

  setStatusFilter(status: ResourceStatusFilter): void {
    this.filters.update(filters => ({ ...filters, status }));
    this.viewMode.set('DETAIL');
    this.clearSelection();
  }

  createResource(request: CreateResourceRequest): void {
    this.loading.set(true);
    this.resourceApi.createResource(request).subscribe({
      next: (resource) => {
        this.loading.set(false);
        this.isCreating.set(false);
        this.loadResources(this.filters(), this.pageNumber());
        this.selectResource(resource.id);
        this.toastService.show(ToastState.Success, 'Resource created successfully.');
      },
      error: (err) => {
        this.error.set(err.message);
        this.loading.set(false);
      },
    });
  }

  nextPage(): void {
    this.pageNumber.update(page => Math.min(page + 1, this.totalPages() - 1));
  }

  previousPage(): void {
    this.pageNumber.update(page => Math.max(page - 1, 0));
  }

  startEdit(): void {
    const resource = this.selectedResource();
    if (!resource) {
      return;
    }
    this.originalResource.set({ ...resource });
    this.updateError.set(null);
    this.isEditMode.set(true);
  }

  cancelEdit(): void {
    this.isEditMode.set(false);
    this.updateError.set(null);
    this.isSaving.set(false);
  }

  saveResource(
    updated: CreateResourceRequest,
    newActiveStatus: boolean
  ): void {
    const id = this.selectedIdSignal();
    const original = this.originalResource();

    if (!id || !original || this.isSaving()) {
      return;
    }

    this.isSaving.set(true);
    this.updateError.set(null);

    const statusChanged = newActiveStatus !== original.active;
    const updateDetails$ = this.resourceApi.updateResource(id, updated);
    const updateStatus$ = statusChanged
      ? this.resourceApi.updateStatus(id, newActiveStatus)
      : of(undefined);

    forkJoin([updateDetails$, updateStatus$]).subscribe({
      next: () => {
        this.isSaving.set(false);
        this.isEditMode.set(false);
        this.refreshSelectedResource(id);
        this.toastService.show(ToastState.Success, 'Resource updated successfully.');
      },
      error: (err) => {
        this.isSaving.set(false);
        const message = this.toUpdateErrorMessage(err);
        this.updateError.set(message);
        this.refreshSelectedResource(id);
      },
    });
  }

  private refreshSelectedResource(id: string): void {
    this.resourceApi.getResourceById(id).subscribe({
      next: (detailed) => {
        const updated: ResourceSummary = {
          id: detailed.id,
          name: detailed.name,
          description: detailed.description ?? '',
          location: detailed.location ?? '',
          type: detailed.type,
          active: detailed.isActive,
        };
        this.resourcesSignal.update(list =>
          list.map(r => r.id === id ? updated : r)
        );
      },
    });
  }

  private toUpdateErrorMessage(err: unknown): string {
    const fallback = 'Failed to update the resource. Please try again.';

    if (err instanceof HttpErrorResponse) {
      const body = err.error;

      if (typeof body === 'string' && body.trim().length > 0) {
        return body;
      }

      if (body && typeof body === 'object') {
        if (typeof body.message === 'string' && body.message.trim().length > 0) {
          return body.message;
        }

        if (Array.isArray(body.errors) && body.errors.length > 0) {
          return body.errors
            .map((e: unknown) => (typeof e === 'string' ? e : (e as { defaultMessage?: string })?.defaultMessage))
            .filter((m: unknown): m is string => typeof m === 'string')
            .join(' ') || fallback;
        }
      }
    }

    return fallback;
  }
}
