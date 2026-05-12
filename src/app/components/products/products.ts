import { Component, OnInit } from '@angular/core';
import { BagItem, Prodacts_model } from '../../models/Products_model';
import { CommonModule, CurrencyPipe, NgFor } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { ColorDepPipe } from '../../pipse/color-dep-pipe';
import { Dialog } from '../dialog/dialog';
import { MatDialog } from '@angular/material/dialog';
import { BagService } from '../../services/bag-service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-products',
  imports: [CommonModule, NgFor, MatCardModule, CurrencyPipe, ColorDepPipe, MatIconModule, MatButtonModule],
  standalone: true,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  constructor(private dialog: MatDialog, private service: BagService) { }

  showCart = false;
  bag: BagItem[] = [];
  amount = 0;
  Tprice = 0;

  ngOnInit() {
    this.service.getBag().subscribe(b => this.bag = b);
    this.service.getAmount$().subscribe(a => this.amount = a);
    this.service.getPrice$().subscribe(p => this.Tprice = p);
  }

  toggleCart() { this.showCart = !this.showCart; }

  increase(name: string) { this.service.increase(name); }
  decrease(name: string) { this.service.decrease(name); }
  remove(name: string) { this.service.remove(name); }

  openDialog(product: Prodacts_model) {
    this.dialog.open(Dialog, { data: product });
  }

  prodacts: Prodacts_model[] = [
    {
      picture: 'pictursBoys/1.png',
      name: 'Green Shirt',
      description: 'Comfortable cotton shirt',
      department: 'Boys Clothing',
      price: 35
    },
    {
      picture: 'pictursBoys/2.png',
      name: ' Striped Shirt',
      description: 'High-quality cotton shirt',
      department: 'Boys Clothing',
      price: 40
    },
    {
      picture: 'pictursBoys/3.png',
      name: 'Black Shirt',
      description: 'Comfortable cotton shirt',
      department: 'Boys Clothing',
      price: 35
    },
    {
      picture: 'pictursBoys/4.png',
      name: 'Red Shirt',
      description: 'High-quality cotton shirt',
      department: 'Boys Clothing',
      price: 40
    },
    {
      picture: 'pictursBoys/5.png',
      name: 'Black and white striped shirt ',
      description: 'Comfortable cotton shirt',
      department: 'Boys Clothing',
      price: 35
    },
    {
      picture: 'pictursBoys/6.png',
      name: 'Light blue Shirt',
      description: 'High-quality cotton shorts',
      department: 'Boys Clothing',
      price: 40
    },
    {
      picture: 'pictursGirls/1.png',
      name: 'Light blue Dress',
      description: 'Light summer dress',
      department: 'Girls Clothing',
      price: 50
    },
    {
      picture: 'pictursGirls/2.png',
      name: 'Green Dress',
      description: 'Colorful striped shirt',
      department: 'Girls Clothing',
      price: 30
    },
    {
      picture: 'pictursGirls/3.png',
      name: 'Brown Dress',
      description: 'Light summer dress',
      department: 'Girls Clothing',
      price: 50
    },
    {
      picture: 'pictursGirls/4.png',
      name: 'Striped Dress',
      description: 'Colorful striped dress',
      department: 'Girls Clothing',
      price: 30
    },
    {
      picture: 'pictursGirls/5.png',
      name: 'Green Dress',
      description: 'Dark winter dress',
      department: 'Girls Clothing',
      price: 50
    },
    {
      picture: 'pictursGirls/6.png',
      name: 'brown dress',
      description: 'Colorful striped shirt',
      department: 'Girls Clothing',
      price: 30
    },
    {
      picture: 'pictursBaby/1.png',
      name: 'Baby Overall',
      description: 'Soft and cozy overall',
      department: 'Babies',
      price: 45
    },
    {
      picture: 'pictursBaby/2.png',
      name: 'Seam Footie',
      description: 'Soft and cozy Footie',
      department: 'Babies',
      price: 22
    },
    {
      picture: 'pictursBaby/3.png',
      name: 'Baby Hat',
      description: 'Cute little hat',
      department: 'Babies',
      price: 45
    },
    {
      picture: 'pictursBaby/4.png',
      name: 'Baby Blue Overall',
      description: 'Soft and cozy overall',
      department: 'Babies',
      price: 15
    },
    {
      picture: 'pictursBaby/5.png',
      name: 'Baby Blanket',
      description: 'Soft and cozy Blanket',
      department: 'Babies',
      price: 45
    },
    {
      picture: 'pictursBaby/6.png',
      name: 'Baby Knit cardigan',
      description: 'Cute little Knit cardigan',
      department: 'Babies',
      price: 15
    },
    {
      picture: 'pictursBoys/1.png',
      name: 'Green Shirt',
      description: 'Comfortable cotton shirt',
      department: 'Boys Clothing',
      price: 35
    },
    {
      picture: 'pictursBoys/2.png',
      name: ' Striped Shirt',
      description: 'High-quality cotton shirt',
      department: 'Boys Clothing',
      price: 40
    },
    {
      picture: 'pictursBoys/3.png',
      name: 'Black Shirt',
      description: 'Comfortable cotton shirt',
      department: 'Boys Clothing',
      price: 35
    },
    {
      picture: 'pictursBoys/4.png',
      name: 'Red Shirt',
      description: 'High-quality cotton shirt',
      department: 'Boys Clothing',
      price: 40
    },
    {
      picture: 'pictursBoys/5.png',
      name: 'Black and white striped shirt ',
      description: 'Comfortable cotton shirt',
      department: 'Boys Clothing',
      price: 35
    },
    {
      picture: 'pictursBoys/6.png',
      name: 'Light blue Shirt',
      description: 'High-quality cotton shorts',
      department: 'Boys Clothing',
      price: 40
    },
    {
      picture: 'pictursGirls/1.png',
      name: 'Light blue Dress',
      description: 'Light summer dress',
      department: 'Girls Clothing',
      price: 50
    },
    {
      picture: 'pictursGirls/2.png',
      name: 'Green Dress',
      description: 'Colorful striped shirt',
      department: 'Girls Clothing',
      price: 30
    },
    {
      picture: 'pictursGirls/3.png',
      name: 'Brown Dress',
      description: 'Light summer dress',
      department: 'Girls Clothing',
      price: 50
    },
    {
      picture: 'pictursGirls/4.png',
      name: 'Striped Dress',
      description: 'Colorful striped dress',
      department: 'Girls Clothing',
      price: 30
    },
    {
      picture: 'pictursGirls/5.png',
      name: 'Green Dress',
      description: 'Dark winter dress',
      department: 'Girls Clothing',
      price: 50
    },
    {
      picture: 'pictursGirls/6.png',
      name: 'brown dress',
      description: 'Colorful striped shirt',
      department: 'Girls Clothing',
      price: 30
    },
    {
      picture: 'pictursBaby/1.png',
      name: 'Baby Overall',
      description: 'Soft and cozy overall',
      department: 'Babies',
      price: 45
    },
    {
      picture: 'pictursBaby/2.png',
      name: 'Seam Footie',
      description: 'Soft and cozy Footie',
      department: 'Babies',
      price: 22
    },
    {
      picture: 'pictursBaby/3.png',
      name: 'Baby Hat',
      description: 'Cute little hat',
      department: 'Babies',
      price: 45
    },
    {
      picture: 'pictursBaby/4.png',
      name: 'Baby Blue Overall',
      description: 'Soft and cozy overall',
      department: 'Babies',
      price: 15
    },
    {
      picture: 'pictursBaby/5.png',
      name: 'Baby Blanket',
      description: 'Soft and cozy Blanket',
      department: 'Babies',
      price: 45
    },
    {
      picture: 'pictursBaby/6.png',
      name: 'Baby Knit cardigan',
      description: 'Cute little Knit cardigan',
      department: 'Babies',
      price: 15
    },
    {
      picture: 'pictursBoys/1.png',
      name: 'Green Shirt',
      description: 'Comfortable cotton shirt',
      department: 'Boys Clothing',
      price: 35
    },
    {
      picture: 'pictursBoys/2.png',
      name: ' Striped Shirt',
      description: 'High-quality cotton shirt',
      department: 'Boys Clothing',
      price: 40
    },
    {
      picture: 'pictursBoys/3.png',
      name: 'Black Shirt',
      description: 'Comfortable cotton shirt',
      department: 'Boys Clothing',
      price: 35
    },
    {
      picture: 'pictursBoys/4.png',
      name: 'Red Shirt',
      description: 'High-quality cotton shirt',
      department: 'Boys Clothing',
      price: 40
    },
    {
      picture: 'pictursBoys/5.png',
      name: 'Black and white striped shirt ',
      description: 'Comfortable cotton shirt',
      department: 'Boys Clothing',
      price: 35
    },
    {
      picture: 'pictursBoys/6.png',
      name: 'Light blue Shirt',
      description: 'High-quality cotton shorts',
      department: 'Boys Clothing',
      price: 40
    },
    {
      picture: 'pictursGirls/1.png',
      name: 'Light blue Dress',
      description: 'Light summer dress',
      department: 'Girls Clothing',
      price: 50
    },
    {
      picture: 'pictursGirls/2.png',
      name: 'Green Dress',
      description: 'Colorful striped shirt',
      department: 'Girls Clothing',
      price: 30
    },
    {
      picture: 'pictursGirls/3.png',
      name: 'Brown Dress',
      description: 'Light summer dress',
      department: 'Girls Clothing',
      price: 50
    },
    {
      picture: 'pictursGirls/4.png',
      name: 'Striped Dress',
      description: 'Colorful striped dress',
      department: 'Girls Clothing',
      price: 30
    },
    {
      picture: 'pictursGirls/5.png',
      name: 'Green Dress',
      description: 'Dark winter dress',
      department: 'Girls Clothing',
      price: 50
    },
    {
      picture: 'pictursGirls/6.png',
      name: 'brown dress',
      description: 'Colorful striped shirt',
      department: 'Girls Clothing',
      price: 30
    },
    {
      picture: 'pictursBaby/1.png',
      name: 'Baby Overall',
      description: 'Soft and cozy overall',
      department: 'Babies',
      price: 45
    },
    {
      picture: 'pictursBaby/2.png',
      name: 'Seam Footie',
      description: 'Soft and cozy Footie',
      department: 'Babies',
      price: 22
    },
    {
      picture: 'pictursBaby/3.png',
      name: 'Baby Hat',
      description: 'Cute little hat',
      department: 'Babies',
      price: 45
    },
    {
      picture: 'pictursBaby/4.png',
      name: 'Baby Blue Overall',
      description: 'Soft and cozy overall',
      department: 'Babies',
      price: 15
    },
    {
      picture: 'pictursBaby/5.png',
      name: 'Baby Blanket',
      description: 'Soft and cozy Blanket',
      department: 'Babies',
      price: 45
    },
    {
      picture: 'pictursBaby/6.png',
      name: 'Baby Knit cardigan',
      description: 'Cute little Knit cardigan',
      department: 'Babies',
      price: 15
    },
    {
      picture: 'pictursBoys/1.png',
      name: 'Green Shirt',
      description: 'Comfortable cotton shirt',
      department: 'Boys Clothing',
      price: 35
    },
    {
      picture: 'pictursBoys/2.png',
      name: ' Striped Shirt',
      description: 'High-quality cotton shirt',
      department: 'Boys Clothing',
      price: 40
    },
    {
      picture: 'pictursBoys/3.png',
      name: 'Black Shirt',
      description: 'Comfortable cotton shirt',
      department: 'Boys Clothing',
      price: 35
    },
    {
      picture: 'pictursBoys/4.png',
      name: 'Red Shirt',
      description: 'High-quality cotton shirt',
      department: 'Boys Clothing',
      price: 40
    },
    {
      picture: 'pictursBoys/5.png',
      name: 'Black and white striped shirt ',
      description: 'Comfortable cotton shirt',
      department: 'Boys Clothing',
      price: 35
    },
    {
      picture: 'pictursBoys/6.png',
      name: 'Light blue Shirt',
      description: 'High-quality cotton shorts',
      department: 'Boys Clothing',
      price: 40
    },
    {
      picture: 'pictursGirls/1.png',
      name: 'Light blue Dress',
      description: 'Light summer dress',
      department: 'Girls Clothing',
      price: 50
    },
    {
      picture: 'pictursGirls/2.png',
      name: 'Green Dress',
      description: 'Colorful striped shirt',
      department: 'Girls Clothing',
      price: 30
    },
    {
      picture: 'pictursGirls/3.png',
      name: 'Brown Dress',
      description: 'Light summer dress',
      department: 'Girls Clothing',
      price: 50
    },
    {
      picture: 'pictursGirls/4.png',
      name: 'Striped Dress',
      description: 'Colorful striped dress',
      department: 'Girls Clothing',
      price: 30
    },
    {
      picture: 'pictursGirls/5.png',
      name: 'Green Dress',
      description: 'Dark winter dress',
      department: 'Girls Clothing',
      price: 50
    },
    {
      picture: 'pictursGirls/6.png',
      name: 'brown dress',
      description: 'Colorful striped shirt',
      department: 'Girls Clothing',
      price: 30
    },
    {
      picture: 'pictursBaby/1.png',
      name: 'Baby Overall',
      description: 'Soft and cozy overall',
      department: 'Babies',
      price: 45
    },
    {
      picture: 'pictursBaby/2.png',
      name: 'Seam Footie',
      description: 'Soft and cozy Footie',
      department: 'Babies',
      price: 22
    },
    {
      picture: 'pictursBaby/3.png',
      name: 'Baby Hat',
      description: 'Cute little hat',
      department: 'Babies',
      price: 45
    },
    {
      picture: 'pictursBaby/4.png',
      name: 'Baby Blue Overall',
      description: 'Soft and cozy overall',
      department: 'Babies',
      price: 15
    },
    {
      picture: 'pictursBaby/5.png',
      name: 'Baby Blanket',
      description: 'Soft and cozy Blanket',
      department: 'Babies',
      price: 45
    },
    {
      picture: 'pictursBaby/6.png',
      name: 'Baby Knit cardigan',
      description: 'Cute little Knit cardigan',
      department: 'Babies',
      price: 15
    }
  ];
}

