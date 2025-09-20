import { Component } from '@angular/core';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  constructor(private loginService:LoginService){

  }
  email:string='';
  password:string='';
  login(){
   console.log(this.email);
   console.log(this.password);
    this.loginService.login(this.email,this.password).subscribe(res=>{

      localStorage.setItem('token',res.accessToken)

      console.log(res.message);
      // window.location();
    },error=>{
      console.error(error)
    }
    
    );




 
  }
}
