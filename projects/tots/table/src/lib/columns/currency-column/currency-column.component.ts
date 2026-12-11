import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TotsBaseColumnComponent } from '../tots-base-column.component';

@Component({
  selector: 'tots-currency-column',
  templateUrl: './currency-column.component.html',
  styleUrls: ['./currency-column.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class CurrencyColumnComponent extends TotsBaseColumnComponent {

}
