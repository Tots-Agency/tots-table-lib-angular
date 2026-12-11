import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TotsBaseColumnComponent } from '../tots-base-column.component';

@Component({
	selector: 'tots-number-column',
	templateUrl: './number-column.component.html',
	styleUrls: ['./number-column.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false
})
export class NumberColumnComponent extends TotsBaseColumnComponent {

}
