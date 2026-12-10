import {Component, input} from '@angular/core';

@Component({
  selector: 'app-master-detail',
  styleUrl: './master-detail.scss',
  templateUrl: './master-detail.html',
})
export class MasterDetail {
  readonly detailVisible = input(true);
}
