import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from "./components/footer/footer.component";
import { HeroComponent } from "./components/hero/hero.component";
import { SloganComponent } from "./pages/home/components/slogan/slogan.component";
import { BannerGridComponent } from "./pages/home/components/banner-grid/banner-grid.component";
import { BannerComponent } from "./pages/home/components/banner/banner.component";
import { BlogComponent } from "./components/blog/blog.component";
import { ProductCarouselComponent } from "./pages/home/components/product-carousel/product-carousel.component";
import { ValuesSectionComponent } from "./pages/home/components/values-section/values-section.component";
import { NewsletterComponent } from "./pages/home/components/newsletter/newsletter.component";
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { AosService } from './utils/aos';
import { HomeComponent } from "./pages/home/home.component";
import { NotificationBarComponent } from "./components/notification-bar/notification-bar.component";
import { SignUpComponent } from "./pages/sign-up/sign-up.component";
import { SignInComponent } from "./pages/sign-in/sign-in.component";
import { ShopComponent } from "./pages/shop/shop.component";

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [SignInComponent, SignUpComponent, HomeComponent, HeaderComponent, NotificationBarComponent, FooterComponent, ShopComponent]
})
export class App implements OnInit {
  constructor(
    private router: Router,
    private aosService: AosService
  ) {}

  ngOnInit() {
    this.aosService.init();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        // Refresh after route change
        setTimeout(() => this.aosService.refresh(), 100);
      });
  }
}
