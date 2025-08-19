import { Component } from '@angular/core';
import { ButtonTextComponent } from "../../../../shared/components/button-text/button-text.component";
import { SlideItemsComponent } from "../slide-items/slide-items.component";

@Component({
  selector: 'app-product-carousel',
  imports: [ButtonTextComponent, SlideItemsComponent],
  templateUrl: './product-carousel.component.html',
  styleUrl: './product-carousel.component.css'
})
export class ProductCarouselComponent {

}
