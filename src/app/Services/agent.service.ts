import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { Item } from '../Interfaces/item';

@Injectable({
  providedIn: 'root'
})
export class AgentService {

  
  private _http = inject(HttpClient);
  private baseurl ="https://localhost:7070/api/ShoppingAgent";

  constructor() {}

  getModelRecommendation():Observable<any>
  {
    return this._http.get(`${this.baseurl}`);
  }

  addPurchase(item: Item):Observable<any>
  {
    return this._http.post(`${this.baseurl}`, item);
  }
}
