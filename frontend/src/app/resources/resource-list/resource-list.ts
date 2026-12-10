import {Component, computed, input, output} from '@angular/core';
import {Pagination} from '../../shared/pagination/pagination';
import {ResourceSummary} from '../resource.models';

@Component({
  imports: [Pagination],
  selector: 'app-resource-list',
  styleUrl: './resource-list.scss',
  templateUrl: './resource-list.html',
})
export class ResourceList {
  readonly resources = input<ResourceSummary[]>([]);
  readonly selectedId = input<string | null>(null);
  readonly loading = input(false);
  readonly error = input<string | null>(null);
  readonly page = input(0);
  readonly totalPages = input(1);

  readonly hasMultiplePages = computed(() => this.totalPages() > 1);

  readonly resourceSelected = output<string>();
  readonly previousPage = output<void>();
  readonly nextPage = output<void>();

}
