import {Component, input, output} from '@angular/core';
import {SelectOption} from '../ui.models';

@Component({
  selector: 'app-toggle-filter',
  styleUrl: './toggle-filter.scss',
  templateUrl: './toggle-filter.html',
})
export class ToggleFilter {
  readonly options = input<SelectOption[]>([]);
  readonly selectedValue = input('');
  readonly valueChanged = output<string>();

  select(value: string): void {
    this.valueChanged.emit(value);
  }
}
