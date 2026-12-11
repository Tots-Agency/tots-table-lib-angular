import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TotsBaseColumnComponent, TotsTableHelper } from '@tots/table';
import moment from 'moment';

@Component({
  selector: 'tots-date-column',
  templateUrl: './date-column.component.html',
  styleUrls: ['./date-column.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class DateColumnComponent extends TotsBaseColumnComponent {

  override getItemValue() : string {
    let value = TotsTableHelper.getItemValueByKey(this.item, this.column.field_key);

    if(value == undefined || value == null || value == ''){
      return '-';
    }

    let date;
    if(this.column.extra.format_in != undefined){
      date = moment(value, this.column.extra.format_in);
    } else {
      date = moment(value);
    }

    if(this.column.extra.format_out != undefined){
      return date.format(this.column.extra.format_out);
    }

    return date.format('MM/DD/YYYY');
  }

}
