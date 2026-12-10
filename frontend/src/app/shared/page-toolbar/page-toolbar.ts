import {Component, input, output} from '@angular/core';
import {SearchFilter} from '../search-filter/search-filter';
import {SelectFilter} from '../select-filter/select-filter';
import {ToggleFilter} from '../toggle-filter/toggle-filter';
import {ToolbarFilter, ToolbarToggle, UiAction} from '../ui.models';

@Component({
  imports: [SearchFilter, SelectFilter, ToggleFilter],
  selector: 'app-page-toolbar',
  styleUrl: './page-toolbar.scss',
  templateUrl: './page-toolbar.html',
})
export class PageToolbar {
  readonly filters = input<ToolbarFilter[]>([]);
  readonly toggle = input<ToolbarToggle | null>(null);
  readonly actions = input<UiAction[]>([]);

  readonly filterChanged = output<{ id: string; value: string }>();
  readonly toggleChanged = output<string>();
  readonly actionSelected = output<UiAction>();

  onFilterChanged(id: string, value: string): void {
    this.filterChanged.emit({ id, value });
  }

  onToggleChanged(value: string): void {
    this.toggleChanged.emit(value);
  }

  onActionSelected(action: UiAction): void {
    if (!action.disabled) {
      this.actionSelected.emit(action);
    }
  }
}
