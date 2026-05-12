import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { TrackingListService } from '../../services/tracking-list-service';
import { TrackingList } from '../../models/Products_model';

@Component({
  selector: 'app-list',
  standalone: true,
  templateUrl: './list.html',
  imports: [
    CommonModule,
    DatePipe,
    MatTableModule,
    MatButtonModule
  ],
})
export class List {
  activities: TrackingList[] = [];
  displayedColumns = ['date', 'actionName', 'productName'];

  sortAscending = true;

  constructor(private trackingService: TrackingListService) { }

  ngOnInit() {
    this.trackingService.getBag().subscribe(res => {
      this.activities = res;
    });
  }
  toggleSort() {
    this.sortAscending = !this.sortAscending;
    this.trackingService.sortByDate(this.sortAscending);
  }
}
