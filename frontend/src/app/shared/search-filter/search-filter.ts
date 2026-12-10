import {Component, input, output} from '@angular/core';

@Component({
  selector: 'app-search-filter',
  styleUrl: './search-filter.scss',
  templateUrl: './search-filter.html',
})
export class SearchFilter {
  readonly value = input('');
  readonly placeholder = input('');
  readonly valueChanged = output<string>();

  onInput(value: string): void {
    this.valueChanged.emit(value);
  }
}
