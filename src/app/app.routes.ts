import { Routes } from '@angular/router';
import { About } from './components/about/about';
import { Bag } from './components/bag/bag';
import { List } from './components/list/list';
import { Products } from './components/products/products';


export const routes: Routes = [
    { path: '', redirectTo: 'Products', pathMatch: 'full' },
    { path: 'Products', component: Products },
    { path: 'Bag', component: Bag },
    { path: 'About', component: About },
    { path: 'list', component: List }
];



