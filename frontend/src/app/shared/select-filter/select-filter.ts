import {Component, input, output} from '@angular/core';
import {SelectOption} from '../ui.models';

@Component({
  selector: 'app-select-filter',
  styleUrl: './select-filter.scss',
  templateUrl: './select-filter.html',
})
export class SelectFilter {
  readonly label = input('');
  readonly value = input('');
  readonly options = input<SelectOption[]>([]);
  readonly valueChanged = output<string>();

  onChange(value: string): void {
    this.valueChanged.emit(value);
  }
}
