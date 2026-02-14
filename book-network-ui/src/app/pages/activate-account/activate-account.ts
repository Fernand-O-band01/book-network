import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgIf } from "@angular/common";
import { CodeInputModule } from 'angular-code-input';
import { AuthenticationService } from '../../services/services/authentication.services';

@Component({
  selector: 'app-activate-account',
  imports: [NgIf, CodeInputModule],
  templateUrl: './activate-account.html',
  styleUrl: './activate-account.scss',
})
export class ActivateAccount {

  message = '';
  isOkay = true;
  submitted = false;

  constructor(
    private router: Router,
    private authService: AuthenticationService
  ){ 

  }

  onCodeCompleted(token: string) {
    this.confirmAccount(token);
  }

  redirectToLogin() {
    this.router.navigate(['/login']);
  }

  redirectToRegister() {
    this.router.navigate(['/register']);
  }

  private confirmAccount(token: string) {
    this.authService.confirm({
      token
    }).subscribe({
      next:() => {
        this.message = 'Account activated successfully! You can now log in.';
        this.isOkay = true;
        this.submitted = true;
      },
      error:() => {
        this.message = 'Invalid or expired activation code. Please try again.';
        this.submitted = true;
        this.isOkay = false;
      }
    })
  }
}
