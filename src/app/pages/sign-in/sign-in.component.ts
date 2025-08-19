import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LogoComponent } from "../../components/logo/logo.component";

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css'],
  imports: [LogoComponent]
})
export class SignInComponent {
  // constructor(private router: Router) {}

  onSignIn() {
    // TODO: handle login logic
    // this.router.navigate(['/']); // Navigate to home after sign in
  }
}
