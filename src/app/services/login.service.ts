
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private loginApiurl = 'http://localhost:3000/teacher/login';
  constructor( private http:HttpClient) { }

  login(email:string,password:string){
    return this.http.post<any>(this.loginApiurl,{email,password});
  }
}
