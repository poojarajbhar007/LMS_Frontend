import { Injectable } from '@angular/core';
import { SUPPORT_URL } from '../../constants/urls';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiResponseHandler } from '../../pipes/operators/api-response.operator';
import {supportRequest } from '../../models/requestModels/supportRequest'; 

@Injectable({
  providedIn: 'root'
})

export class Support {
  constructor(private http : HttpClient) { }

  addIssueRequest(payload : supportRequest) : Observable<any>{
    const url = SUPPORT_URL;
    return this.http.post<any>(url, payload).pipe(
      apiResponseHandler<any>()
    );
  }


}
