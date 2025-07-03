import { Injectable } from '@angular/core';
import { ROLE_SELECTION } from '../../constants/urls';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiResponseHandler } from '../../pipes/operators/api-response.operator';
import { roleRequest } from '../../models/requestModels/roleRequest';
import { roleSelectionResponse } from '../../models/responseModels/roleSelectionResponse';

@Injectable({
  providedIn: 'root'
})

export class RoleService {
  constructor(private http : HttpClient) { }

  selectRole(request: roleRequest) : Observable<roleSelectionResponse>{
    const url = ROLE_SELECTION;
    return this.http.post<roleSelectionResponse>(url, request).pipe(
      apiResponseHandler<roleSelectionResponse>()
    );
  }
}
