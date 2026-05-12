import { Injectable } from '@angular/core';
import { TrackingList } from '../models/Products_model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
//צרי service שיכיל מערך ויוסיף כל פעולה שקוראת באתר- תאריך ושעה בפורמט ברור, שם הפעולה, והמצור עליו נעשתה הפעולה.
//בעמוד של מעקב אחר פעולות המשתמשים הציגי את הרשימה.
//תני אפשרות של מיון הרשומות לפי תאריך בסדר עולה ויורד.

export class TrackingListService {
  private trackingList: TrackingList[] = [];
  private trackingList$ = new BehaviorSubject<TrackingList[]>([]);

  getBag() {
    return this.trackingList$.asObservable();
  }
  addToList(productName: string, actionName: string) {
    const action: TrackingList = { productName, actionName, date: new Date() };
    this.trackingList.push(action);
    this.trackingList$.next([...this.trackingList]);
  }
  sortByDate(ascending: boolean = true) {
    const sorted = [...this.trackingList].sort((a, b) =>
      ascending
        ? a.date.getTime() - b.date.getTime()
        : b.date.getTime() - a.date.getTime()
    );

    this.trackingList$.next(sorted);
  }
}
