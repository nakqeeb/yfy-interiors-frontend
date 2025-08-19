import { Injectable } from '@angular/core';
import * as AOS from 'aos';

@Injectable({ providedIn: 'root' })
export class AosService {
  init() {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,         // Animate only once
      mirror: false,      // Don't mirror on scroll up
      anchorPlacement: 'top-bottom' // Default trigger
    });
  }

  refresh() {
    AOS.refresh();
  }
}
