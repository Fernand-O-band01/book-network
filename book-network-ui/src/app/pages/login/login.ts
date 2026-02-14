import { Component } from '@angular/core';
import { AuthenticationRequest } from '../../services/models';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../../services/services/authentication.services';
import { Token } from '../../services/token/token';


@Component({
  selector: 'app-login',
  imports: [NgIf, NgFor, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  authRequest: AuthenticationRequest = {
    email: '',
    password: ''
  };

  errorMsg: Array<string> = [];

  constructor(
    private router: Router,
    private authService: AuthenticationService,
    private tokenService: Token

  ){ 

  }

  login() {

    this.errorMsg = [];
    this.authService.authenticate({
      body: this.authRequest
    }).subscribe({
      next: (response) =>{
        this.tokenService.setToken(response.token as string);
        this.router.navigate(['/books']);
      },
      error: (error) => {
        console.error(error);
        if(error.error.validationErrors){
          this.errorMsg = error.error.validationErrors;
        } else {
          this.errorMsg.push(error.error.message);
        }
        
      }
    })
  }
  
  register() {

    this.router.navigate(['/register']);
  }


}
