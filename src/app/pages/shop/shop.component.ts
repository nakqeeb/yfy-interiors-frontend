import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { HeroComponent } from "../../components/hero/hero.component";

@Component({
  selector: 'app-shop',
  imports: [HeroComponent],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css'
})
export class ShopComponent {
  products = [
    { id: 1, img: "images/couch.jpg", title: "Loveseat Sofa", price: "$199.00", discountPrice: "$400.00" },
    { id: 2, img: "images/lamp.jpg", title: "Table Lamp", price: "$24.99" },
    { id: 3, img: "images/beige-lamp.jpg", title: "Beige Table Lamp", price: "$24.99" },
    { id: 4, img: "images/bamboo-basket.jpg", title: "Bamboo basket", price: "$24.99" },
    { id: 5, img: "images/toaster.jpg", title: "Toasted", price: "$224.99" },
    // More items...
  ];
  categoryFilterHandler(event: Event) {
    const category = (event.target as HTMLSelectElement).value;
    console.log('Selected category:', category);
    // 👉 Dispatch action or call service to filter products
    // this.store.dispatch(filterProductsByCategory({ category }));
  }
}
