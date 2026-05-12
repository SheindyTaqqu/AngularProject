export class Prodacts_model {
    picture?: string
    name?: string
    description?: string
    department?: string
    price?: number

}

export interface BagItem {
  product: Prodacts_model;
  quantity: number;
}

export interface TrackingList{
  date:Date
  productName:string
  actionName:string
}