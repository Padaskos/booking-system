import {Component, computed, input, output} from '@angular/core';

@Component({
  selector: 'app-pagination',
  styleUrl: './pagination.scss',
  templateUrl: './pagination.html',
})
export class Pagination {
  readonly page = input(0);
  readonly totalPages = input(1);
  readonly previous = output<void>();
  readonly next = output<void>();

  readonly hasMultiplePages = computed(() => this.totalPages() > 1);
  readonly displayPage = computed(() => this.page() + 1);
  readonly canGoPrevious = computed(() => this.page() > 0);
  readonly canGoNext = computed(() => this.page() < this.totalPages() - 1);

  goPrevious(): void {
    if (this.canGoPrevious()) {
      this.previous.emit();
    }
  }

  goNext(): void {
    if (this.canGoNext()) {
      this.next.emit();
    }
  }
}
