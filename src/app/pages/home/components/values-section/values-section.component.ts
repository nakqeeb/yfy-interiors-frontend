import { Component } from '@angular/core';

@Component({
  selector: 'app-values-section',
  imports: [],
  templateUrl: './values-section.component.html',
  styleUrl: './values-section.component.css'
})
export class ValuesSectionComponent {
  values = [
	{ id: 1, img: "images/fast-delivery.svg", title: "Free Shipping", desc: "Order above $200" },
	{ id: 2, img: "images/money.svg", title: "Money-back", desc: "30 days guarantee" },
	{ id: 3, img: "images/lock.svg", title: "Secure Payments", desc: "Secured by Stripe" },
	{ id: 4, img: "images/call.svg", title: "24/7 Support", desc: "Phone and Email support" },
];
}
