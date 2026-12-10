import {Component, computed, inject, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Text} from '../../core/i18n/text';
import {Auth} from '../../core/auth/auth';
import {MasterDetail} from '../../shared/master-detail/master-detail';
import {PageHeader} from '../../shared/page-header/page-header';
import {PageShell} from '../../shared/page-shell/page-shell';
import {PageToolbar} from '../../shared/page-toolbar/page-toolbar';
import {ToolbarFilter, ToolbarToggle, UiAction} from '../../shared/ui.models';
import {ResourceDetail} from '../resource-detail/resource-detail';
import {ResourceList} from '../resource-list/resource-list';
import {CreateResourceForm} from '../create-resource-form/create-resource-form';
import {ResourceFacade} from '../resource.facade';
import {ResourceStatusFilter, ResourceType} from '../resource.models';

@Component({
  imports: [
    PageShell,
    PageHeader,
    PageToolbar,
    MasterDetail,
    ResourceList,
    ResourceDetail,
    CreateResourceForm,
  ],
  selector: 'app-resources-page',
  styleUrl: './resources-page.scss',
  templateUrl: './resources-page.html',
})
export class ResourcesPage implements OnInit {
  readonly facade = inject(ResourceFacade);
  private readonly textService = inject(Text);
  private readonly route = inject(ActivatedRoute);
  protected readonly auth = inject(Auth);

  readonly text = this.textService.value;

  readonly toolbarFilters = computed<ToolbarFilter[]>(() => {
    const filters = this.facade.filters();

    return [
      {
        id: 'type',
        type: 'select',
        label: this.text.resources.filters.resourceType,
        value: filters.type,
        options: [
          { label: this.text.resources.filters.resourceType, value: 'ALL' },
          { label: 'Room', value: 'ROOM' },
          { label: 'Laptop', value: 'LAPTOP' },
          { label: 'Camera', value: 'CAMERA' },
          { label: 'Car', value: 'CAR' },
        ],
      },
      {
        id: 'name',
        type: 'search',
        placeholder: this.text.resources.filters.searchName,
        value: filters.name,
      },
      {
        id: 'location',
        type: 'search',
        placeholder: this.text.resources.filters.searchLocation,
        value: filters.location,
      },
    ];
  });

  readonly toolbarToggle = computed<ToolbarToggle | null>(() => {
    if (!this.auth.isAdmin()) return null;
    return {
      selectedValue: this.facade.filters().status,
      options: [
        { label: this.text.resources.filters.active, value: 'ACTIVE' },
        { label: this.text.resources.filters.inactive, value: 'INACTIVE' },
      ],
    };
  });

  readonly toolbarActions = computed<UiAction[]>(() => {
    if (!this.auth.isAdmin()) return [];
    if (this.facade.viewMode() === 'CREATE') {
      return [
        {
          label: this.text.resources.actions.cancelCreate,
          priority: 'secondary',
        },
      ];
    }
    return [
      {
        label: this.text.resources.actions.createResource,
        priority: 'primary',
      },
    ];
  });

  onFilterChanged(event: { id: string; value: string }): void {
    if (event.id === 'type') {
      this.facade.setTypeFilter(event.value as ResourceType | 'ALL');
    }

    if (event.id === 'name') {
      this.facade.setNameSearch(event.value);
    }

    if (event.id === 'location') {
      this.facade.setLocationSearch(event.value);
    }
  }

  onToggleChanged(value: string): void {
    this.facade.setStatusFilter(value as ResourceStatusFilter);
  }

  ngOnInit(): void {
    const selectedResourceId = this.route.snapshot.queryParamMap.get('selectedResourceId');
    if (selectedResourceId) {
      this.facade.selectResource(selectedResourceId);
    }
  }

  onActionSelected(action: UiAction): void {
    if (action.label === this.text.resources.actions.createResource) {
      this.facade.showCreateForm();
    } else if (action.label === this.text.resources.actions.cancelCreate) {
      this.facade.clearSelection();
    }
  }
}
