import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

import { RouterLink, RouterOutlet } from '@angular/router';
import { BagService } from '../../services/bag-service';

@Component({
  selector: 'app-site',
  standalone: true,
  imports: [RouterLink, RouterOutlet, RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule],
  templateUrl: './site.html',
  styleUrl: './site.css',
})
export class Site {
  constructor(private service: BagService) { }
  amount?: number;

  ngOnInit() {
    this.service.getAmount$().subscribe(c => this.amount = c);

  }
}




