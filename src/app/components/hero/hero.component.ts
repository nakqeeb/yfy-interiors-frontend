import { Component, input } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  showLinkGroup = input<boolean>(false);
  linksName = input<string[]>([])
  showSlides = input<boolean>(false);
  slides = input< { img: string, caption: string }[]>();
  bannerImg = input<string>();
  bannerTitle = input<string>();
  bannerDescription = input<string>();

  currentSlide = 0;
  autoSlideInterval: any;
  isPaused = false;

  ngOnInit() {
    if (this.showSlides()) {
      this.startAutoSlide();
    }
  }

  ngOnDestroy() {
    clearInterval(this.autoSlideInterval);
  }

  startAutoSlide() {
    this.autoSlideInterval = setInterval(() => {
      if (!this.isPaused) {
        this.next();
      }
    }, 3000);
  }

  pauseAutoSlide() {
    this.isPaused = true;
  }

  resumeAutoSlide() {
    this.isPaused = false;
  }

  prev() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  next() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }
}
