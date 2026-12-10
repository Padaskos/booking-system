import {Injectable} from '@angular/core';
import {APP_TEXT} from './app-text';

@Injectable({
  providedIn: 'root',
})
export class Text {
  readonly value = APP_TEXT;
}
