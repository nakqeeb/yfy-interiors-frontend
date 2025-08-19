import { Component } from '@angular/core';
import { BannerGridComponent } from './components/banner-grid/banner-grid.component';
import { BannerComponent } from './components/banner/banner.component';
import { BlogComponent } from '../../components/blog/blog.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { NewsletterComponent } from './components/newsletter/newsletter.component';
import { ProductCarouselComponent } from './components/product-carousel/product-carousel.component';
import { SloganComponent } from './components/slogan/slogan.component';
import { ValuesSectionComponent } from './components/values-section/values-section.component';

@Component({
  selector: 'app-home',
  imports: [HeroComponent, SloganComponent, BannerGridComponent, BannerComponent, BlogComponent, ProductCarouselComponent, ValuesSectionComponent, NewsletterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
    slides = [
    { img: 'images/Living-Room.jpg', caption: 'Slide 1' },
    { img: 'images/Living-Room2.jpg', caption: 'Slide 2' },
    { img: 'images/Living-Room3.jpg', caption: 'Slide 3' },
    { img: 'images/Living-Room4.jpg', caption: 'Slide 4' },
    { img: 'images/Living-Room5.jpg', caption: 'Slide 5' },
  ];
}
