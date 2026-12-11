import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TotsBaseColumnComponent } from '../tots-base-column.component';

@Component({
  selector: 'tots-boolean-column',
  templateUrl: './boolean-column.component.html',
  styleUrls: ['./boolean-column.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class BooleanColumnComponent extends TotsBaseColumnComponent {

}