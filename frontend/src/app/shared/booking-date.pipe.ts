import {Pipe, PipeTransform} from '@angular/core';
import {DatePipe} from '@angular/common';

@Pipe({
  name: 'bookingDate',
  standalone: true,
})
export class BookingDatePipe implements PipeTransform {
  private readonly datePipe = new DatePipe('en-GB');

  transform(value: string | null | undefined): string {
    if (!value) {
      return '';
    }
    return this.datePipe.transform(value, 'd MMMM yyyy, HH:mm') ?? value;
  }
}
