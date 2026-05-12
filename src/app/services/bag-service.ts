import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { BagItem, Prodacts_model, TrackingList } from "../models/Products_model";
import { TrackingListService } from "./tracking-list-service";

@Injectable({
  providedIn: 'root'
})
export class BagService {
  constructor(private service: TrackingListService) { }

  private bag: BagItem[] = [];
  private bag$ = new BehaviorSubject<BagItem[]>([]);
  public amount: number = 0;
  private amount$ = new BehaviorSubject<number>(0);
  public Tprice: number = 0;
  private Tprice$ = new BehaviorSubject<number>(0);
  private notify() {
  this.Tprice$.next(this.Tprice);
  this.amount$.next(this.amount);
  this.bag$.next([...this.bag]);
}

  getBag() {
    return this.bag$.asObservable();
  }

  addToBag(product: Prodacts_model) {
    const found = this.bag.find(p => p.product.name === product.name);
    const total = product.price;
    if (found) {
      found.quantity++;
      this.amount++;
      if (total == null) return; 
      this.Tprice += total;

    } else {
      this.bag.push({ product, quantity: 1 });
      this.amount++;
      if (total == null) return; 
      this.Tprice += total;
    }
    this.notify()
    this.service.addToList("add", String(product.name))
  }

  increase(name: string) {
    const item = this.bag.find(p => p.product.name == name);
    const total = item?.product.price;
    if (item) {
      item.quantity++;
      this.amount++;
      if (total == null) return; 
      this.Tprice += total;
      this.notify()
      this.service.addToList("increase", String(item?.product.name))
    }
  }

  decrease(name: string) {
    const item = this.bag.find(p => p.product.name == name);
    const total = item?.product.price;
    if (item && item.quantity > 1) {
      item.quantity--;
      this.amount--;
      if (total == null) return; 
      this.Tprice -= total;
    } else {
      this.bag = this.bag.filter(p => p.product.name !== name);
      this.amount--;
      if (total == null) return; 
      this.Tprice -= total;
    }
    this.notify()

    this.service.addToList("decrease", String(item?.product.name))
  }

  remove(name: string) {
    const item = this.bag.find(p => p.product.name === name);
    if (!item) return;
    const quantity = item.quantity;
    this.amount -= quantity;
    const total = item.product.price;
   if (total == null) return; 
    this.Tprice -= total * quantity;
    this.bag = this.bag.filter(p => p.product.name !== name);

    this.notify()

    this.service.addToList("remove", String(item?.product.name))
  }
  getAmount$() {
    return this.amount$.asObservable();
  }
  getPrice$() {
    return this.Tprice$.asObservable();
  }

}
