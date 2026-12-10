import {Component, input} from '@angular/core';

@Component({
  selector: 'app-page-header',
  styleUrl: './page-header.scss',
  templateUrl: './page-header.html',
})
export class PageHeader {
  readonly title = input.required<string>();
}
