
import { Component, Inject } from '@angular/core';
import { Prodacts_model } from '../../models/Products_model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CurrencyPipe } from '@angular/common';
import { BagService } from '../../services/bag-service';
import { MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [CurrencyPipe, MatCard, MatCardHeader, MatCardTitle, MatCardContent, MatCardActions],
  templateUrl: './dialog.html'
})
export class Dialog {
  constructor(
    @Inject(MAT_DIALOG_DATA) public product: Prodacts_model,
    private dialogRef: MatDialogRef<Dialog>, private service: BagService) { }

  addToCart() {
    this.service.addToBag(this.product);
    // let str = String(this.product.name);
    this.dialogRef.close();
  }
}


