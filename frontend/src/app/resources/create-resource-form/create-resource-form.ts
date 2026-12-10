import {Component, inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ResourceFacade} from '../resource.facade';

@Component({
  selector: 'app-create-resource-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  styleUrl: './create-resource-form.scss',
  templateUrl: './create-resource-form.html',
})
export class CreateResourceForm {
  private readonly fb = inject(FormBuilder);
  protected readonly resourceFacade = inject(ResourceFacade);

  form: FormGroup = this.fb.group({
    name: ['', Validators.required],
    type: ['', Validators.required],
    location: ['', Validators.required],
    description: ['']
  });

  create(): void {
    if (this.form.valid) {
      this.resourceFacade.createResource(this.form.value);
    }
  }
}
