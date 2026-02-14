import { Component } from '@angular/core';
import { RegistrationRequest } from '../../services/models';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../../services/services/authentication.services';


@Component({
  selector: 'app-register',
  imports: [NgIf, NgFor, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  registerRequest: RegistrationRequest = {

    email: '',
    firstname: '',
    lastname: '',
    password: ''

  };

  errorMsg: Array<string> = [];

    constructor(
      private router: Router,
      private authService: AuthenticationService
    ){ 
  
    }

  register() {
    this.errorMsg = [];
    this.authService.register({
      body: this.registerRequest
    }).subscribe({ 
      next: (response) => {
        console.log('Registro Exitoso', response);
        this.router.navigate(['/activate-account']);
      },
      error: (error) => {
        this.errorMsg = error.error.validationErrors; 
      }
    });
  }

  login() {
    this.router.navigate(['/login']);
  }

}
