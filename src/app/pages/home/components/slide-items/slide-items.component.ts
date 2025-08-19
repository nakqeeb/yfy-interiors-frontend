import { Component } from '@angular/core';
import { ProductComponent } from "../../../../components/product/product.component";

@Component({
  selector: 'app-slide-items',
  imports: [ProductComponent],
  templateUrl: './slide-items.component.html',
  styleUrl: './slide-items.component.css'
})
export class SlideItemsComponent {
  productSlider = [
	{ id: 1, img: "images/couch.jpg", title: "Loveseat Sofa", price: "$199.00", discountPrice: "$400.00" },
	{ id: 2, img: "images/lamp.jpg", title: "Table Lamp", price: "$24.99" },
	{ id: 3, img: "images/beige-lamp.jpg", title: "Beige Table Lamp", price: "$24.99" },
	{ id: 4, img: "images/bamboo-basket.jpg", title: "Bamboo basket", price: "$24.99" },
	{ id: 5, img: "images/toaster.jpg", title: "Toasted", price: "$224.99" },
	// More items...
];
}
