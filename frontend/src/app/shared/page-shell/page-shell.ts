import {Component} from '@angular/core';
import {Sidebar} from '../sidebar/sidebar';

@Component({
  imports: [Sidebar],
  selector: 'app-page-shell',
  styleUrl: './page-shell.scss',
  templateUrl: './page-shell.html',
})
export class PageShell {}
