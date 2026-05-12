import { Component, Input } from '@angular/core';
import { BagItem, Prodacts_model } from '../../models/Products_model';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { BagService } from '../../services/bag-service';
import { MatCard } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-bag',
  standalone: true,
  imports: [CurrencyPipe, CommonModule,MatCard,MatIcon],
  templateUrl: './bag.html',
  styleUrl: './bag.css'
})
export class Bag {
  constructor(private service: BagService) { }
  bag: BagItem[] = [];
  amount?:number;
  Tprice?:number;

ngOnInit() {
  this.service.getAmount$().subscribe(a => this.amount = a);
  this.service.getBag().subscribe(b => this.bag = b);
  this.service.getPrice$().subscribe(p => this.Tprice = p);
}

increase(name:string) {
  this.service.increase(name);
}

decrease(name:string) {
  this.service.decrease(name);
}

remove(name:string) {
  this.service.remove(name);
}



}
