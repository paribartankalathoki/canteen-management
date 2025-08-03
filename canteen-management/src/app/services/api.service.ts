import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from 'environments/environment';
import {ItemModel} from '@/feature-modules/items-modules/models/item-model.model';
import { OrderModel } from '@/feature-modules/items-modules/models/order-model.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  apiUrlEndPoint: string = '/api/v1/items';
  baseUrl: string = environment.baseUrl;

  apiUrlPoints: string = '/api/v1/orders';
  
  constructor(private httpClient: HttpClient) {}
  getUser(id: string) {
    console.log('Changed by deepak');
  }

  countOrder(){
    return this.httpClient.get(this.baseUrl.concat("/api/v1/counter"))
  }
  //Updating the data of edit form
  updateItem(id: any, items: any): Observable<ItemModel> {
    const update = this.baseUrl.concat(this.apiUrlEndPoint) + "/" + id;
    return this.httpClient.put<ItemModel>(update, items);
  }
  //Removing the  card from the remove button in avilable component
  delete(id: any): Observable<ItemModel> {
    return this.httpClient.delete<ItemModel>(this.baseUrl.concat(this.apiUrlEndPoint) + "/delete/" + id);
  }

  apiService(apiService: any) {
    throw new Error('Method not implemented.');
  }
  //Getting the data of the add item form
  editItem(id: number, item: ItemModel) {
    return this.httpClient.put<ItemModel>(
      this.baseUrl.concat(this.apiUrlEndPoint).concat('/' + id), item
    );

    // throw new Error('Method not implemented.');
  }

  //Adding the data to the data base of Add item
  addItem(item: ItemModel) {
    return this.httpClient.post<ItemModel>(
      this.baseUrl.concat(this.apiUrlEndPoint),
      item
    );
  }

  onSaveFile(file: string | Blob): Observable<any> {
    const formData: FormData = new FormData();
    formData.append('file', file);

    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'multipart/form-data');
    return this.httpClient.post(
      this.baseUrl + this.apiUrlEndPoint + '/image',
      formData,
      { headers }
    );
  }

  onAuthenticate(value: any): Observable<any> {
    return this.httpClient.post<any>(
      this.baseUrl.concat(this.apiUrlEndPoint),
      value
    );
  }
  //orderAPi
  // apiUrlPoint: string = '/api/v1/orders';

  onOrderList(list: OrderModel[]): Observable<OrderModel[]> {
    console.log(list);
    return this.httpClient.post<OrderModel[]>(
      this.baseUrl.concat(this.apiUrlPoints + '/orderitem'),
      list
    );
  }

  //removing order items ko lagi create gareko api work
  removeOrders(id: any) {
    return this.httpClient.delete<any>(
      this.baseUrl.concat(this.apiUrlPoints + '/delete/') + id
    );
  }
  onOrderItem(): Observable<OrderModel[]> {
    return this.httpClient.get<OrderModel[]>(
      this.baseUrl.concat(this.apiUrlPoints + '/getall')
      
    );
  }

  listOrderByOrderid(orderid:any){
    return this.httpClient.get<OrderModel[]>(this.baseUrl.concat(this.apiUrlPoints+"/getbyorderid")+"/"+orderid);
  }

  getAllOrderItem(page: number): Observable<OrderModel[]> {
    let params = new HttpParams();
    params = params.append('page', page||0);
    params = params.append('size', 10);

    return this.httpClient.get<OrderModel[]>(
      this.baseUrl.concat(this.apiUrlPoints), {params}
    );
  }

  getfiveOrderItem(page: number): Observable<OrderModel[]> {
    let params = new HttpParams();
    params = params.append('page', page||0);
    params = params.append('size', 5);

    return this.httpClient.get<OrderModel[]>(
      this.baseUrl.concat(this.apiUrlPoints), {params}
    );
  }

  listItem(): Observable<ItemModel[]> {
    return this.httpClient.get<ItemModel[]>(
      this.baseUrl.concat(this.apiUrlEndPoint)
    );
  }

  //filtering status wise available, cooked
  onSelectedItems(status: any): Observable<any> {
    return this.httpClient.get<any>(this.baseUrl.concat(this.apiUrlEndPoint+"/food/")+status);
  }


  getUserDetailById(id: any): Observable<ItemModel> {
    return this.httpClient.get<ItemModel>(this.baseUrl.concat(this.apiUrlEndPoint).concat('/' + id));
  }
}
