import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHome, faShop, faBlog, faMessage } from '@fortawesome/free-solid-svg-icons';
import { LogoComponent } from "../logo/logo.component";
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-header',
  imports: [FontAwesomeModule, LogoComponent, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  faHome = faHome;
  faShop = faShop;
  faBlog = faBlog;
  faMessage = faMessage;

  isMenuOpen: boolean = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}
