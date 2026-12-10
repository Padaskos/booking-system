import {Component, computed, effect, inject, input, viewChild} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {Text} from '../../core/i18n/text';
import {Auth} from '../../core/auth/auth';
import {UiAction} from '../../shared/ui.models';
import {ToggleFilter} from '../../shared/toggle-filter/toggle-filter';
import {ResourceSummary} from '../resource.models';
import {ResourceFacade} from '../resource.facade';
import {CreateBookingForm} from '../../bookings/create-booking-form/create-booking-form';

@Component({
  selector: 'app-resource-detail',
  imports: [ReactiveFormsModule, ToggleFilter, CreateBookingForm],
  styleUrl: './resource-detail.scss',
  templateUrl: './resource-detail.html',
})
export class ResourceDetail {
  readonly resource = input<ResourceSummary | null>(null);

  protected readonly facade = inject(ResourceFacade);
  protected readonly auth = inject(Auth);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly textService = inject(Text);
  readonly text = this.textService.value;

  private readonly bookingForm = viewChild(CreateBookingForm);

  editForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    location: ['', Validators.required],
  });

  editActiveStatus = false;

  readonly statusOptions = computed(() => [
    { label: this.text.resources.edit.status.active, value: 'true' },
    { label: this.text.resources.edit.status.inactive, value: 'false' },
  ]);

  constructor() {
    effect(() => {
      const resource = this.resource();
      if (this.facade.isEditMode() && resource) {
        this.editForm.patchValue({
          name: resource.name,
          description: resource.description ?? '',
          location: resource.location ?? '',
        });
        this.editActiveStatus = resource.active;
      }
    });
  }

  readonly actions = computed<UiAction[]>(() => {
    if (this.facade.isEditMode()) {
      const saving = this.facade.isSaving();
      return [
        { label: this.text.resources.actions.saveResource, priority: 'primary', disabled: saving },
        { label: this.text.resources.actions.cancelEdit, priority: 'secondary', disabled: saving },
      ];
    }

    if (this.facade.isBookingFormOpen()) {
      const submitting = this.facade.isSubmittingBooking();
      return [
        { label: this.text.resources.actions.submitBooking, priority: 'primary', disabled: submitting },
        { label: this.text.resources.actions.cancelBooking, priority: 'secondary', disabled: submitting },
      ];
    }

    const base: UiAction[] = [];

    if (this.resource()?.active) {
      base.push({ label: this.text.resources.actions.makeBooking, priority: 'primary' });
    }

    if (this.auth.isAdmin()) {
      base.push({ label: this.text.resources.actions.viewBookings, priority: 'secondary' });
    }

    if (this.auth.isAdmin()) {
      base.push({ label: this.text.resources.actions.editResource, priority: 'secondary' });
    }

    return base;
  });

  onStatusChanged(value: string): void {
    this.editActiveStatus = value === 'true';
  }

  onActionClicked(action: UiAction): void {
    if (action.disabled) {
      return;
    }

    switch (action.label) {
      case this.text.resources.actions.saveResource:
        this.submitEdit();
        break;
      case this.text.resources.actions.cancelEdit:
        this.facade.cancelEdit();
        break;
      case this.text.resources.actions.makeBooking:
        this.facade.openBookingForm();
        break;
      case this.text.resources.actions.submitBooking:
        this.bookingForm()?.submit();
        break;
      case this.text.resources.actions.cancelBooking:
        this.facade.closeBookingForm();
        break;
      case this.text.resources.actions.viewBookings: {
        const id = this.resource()?.id;
        if (id) {
          this.router.navigate(['/resources', id, 'bookings']);
        }
        break;
      }
      case this.text.resources.actions.editResource:
        this.facade.startEdit();
        break;
    }
  }

  protected submitEdit(): void {
    if (this.editForm.invalid || this.facade.isSaving()) {
      return;
    }

    const resource = this.resource();
    if (!resource) {
      return;
    }

    this.facade.saveResource(
      {
        name: this.editForm.value.name,
        description: this.editForm.value.description || null,
        location: this.editForm.value.location,
        type: resource.type,
      },
      this.editActiveStatus
    );
  }
}
