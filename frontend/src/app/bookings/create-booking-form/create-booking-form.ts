import {Component, inject} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import {ResourceFacade} from '../../resources/resource.facade';

function startNotInPastValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) {
    return null;
  }

  const start = new Date(control.value);

  if (Number.isNaN(start.getTime())) {
    return { invalidDate: true };
  }

  return start.getTime() < Date.now() ? { startInPast: true } : null;
}

function endAfterStartValidator(group: AbstractControl): ValidationErrors | null {
  const startValue = group.get('startTime')?.value;
  const endValue = group.get('endTime')?.value;

  if (!startValue || !endValue) {
    return null;
  }

  const start = new Date(startValue);
  const end = new Date(endValue);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return null;
  }

  return end.getTime() <= start.getTime() ? { endBeforeStart: true } : null;
}

@Component({
  selector: 'app-create-booking-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  styleUrl: './create-booking-form.scss',
  templateUrl: './create-booking-form.html',
})
export class CreateBookingForm {
  private readonly fb = inject(FormBuilder);
  protected readonly resourceFacade = inject(ResourceFacade);

  form: FormGroup = this.fb.group(
    {
      startTime: ['', [Validators.required, startNotInPastValidator]],
      endTime: ['', Validators.required],
      bookingDescription: [''],
    },
    { validators: endAfterStartValidator },
  );

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { startTime, endTime, bookingDescription } = this.form.value;
    this.resourceFacade.createBooking({
      startTime: new Date(startTime).toISOString(),
      endTime: new Date(endTime).toISOString(),
      bookingDescription,
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!control && control.invalid && control.touched;
  }

  hasError(controlName: string, errorName: string): boolean {
    const control = this.form.get(controlName);
    return !!control && control.touched && control.hasError(errorName);
  }

  hasEndBeforeStartError(): boolean {
    return (
      this.form.hasError('endBeforeStart') &&
      !!this.form.get('endTime')?.touched &&
      !!this.form.get('startTime')?.touched
    );
  }
}
