import {Component, computed, inject, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {Text} from '../../core/i18n/text';
import {MasterDetail} from '../../shared/master-detail/master-detail';
import {PageHeader} from '../../shared/page-header/page-header';
import {PageShell} from '../../shared/page-shell/page-shell';
import {PageToolbar} from '../../shared/page-toolbar/page-toolbar';
import {ToolbarToggle, UiAction} from '../../shared/ui.models';
import {BookingDetail} from '../booking-detail/booking-detail';
import {BookingList} from '../booking-list/booking-list';
import {BookingFacade} from '../booking.facade';
import {BookingPeriod} from '../booking.models';

@Component({
  imports: [
    PageShell,
    PageHeader,
    PageToolbar,
    MasterDetail,
    BookingList,
    BookingDetail,
  ],
  selector: 'app-bookings-page',
  styleUrl: './bookings-page.scss',
  templateUrl: './bookings-page.html',
})
export class BookingsPage implements OnInit {
  readonly facade = inject(BookingFacade);
  private readonly textService = inject(Text);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly text = this.textService.value;

  readonly isResourceMode = computed(() => this.facade.viewMode().type === 'RESOURCE_BOOKINGS');

  readonly resourceId = computed(() => {
    const mode = this.facade.viewMode();
    return mode.type === 'RESOURCE_BOOKINGS' ? mode.resourceId : null;
  });

  readonly pageTitle = computed(() =>
    this.isResourceMode() ? 'Resource Bookings' : this.text.bookings.title
  );

  readonly toolbarToggle = computed<ToolbarToggle>(() => ({
    selectedValue: this.facade.period(),
    options: [
      { label: this.text.bookings.filters.upcoming, value: 'UPCOMING' },
      { label: this.text.bookings.filters.previous, value: 'PREVIOUS' },
    ],
  }));

  readonly toolbarActions: UiAction[] = [];

  ngOnInit(): void {
    const resourceId = this.route.snapshot.paramMap.get('resourceId');
    if (resourceId) {
      this.facade.setResourceBookingsMode(resourceId);
    } else {
      this.facade.setMyBookingsMode();
    }
  }

  onToggleChanged(value: string): void {
    this.facade.setPeriod(value as BookingPeriod);
  }

  onBackClicked(): void {
    const id = this.resourceId();
    if (id) {
      this.router.navigate(['/resources'], { queryParams: { selectedResourceId: id } });
    }
  }

  onViewResource(resourceId: string): void {
    this.router.navigate(['/resources'], { queryParams: { selectedResourceId: resourceId } });
  }
}
