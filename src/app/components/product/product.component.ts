import { Component, Input } from '@angular/core';
import { NewLabelComponent } from "../new-label/new-label.component";
import { StarComponent } from "../star/star.component";

@Component({
  selector: 'app-product',
  imports: [NewLabelComponent, StarComponent],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {
  @Input() img!: string;
  @Input() title!: string;
  @Input() price!: string;
  @Input() discountPrice?: string;
}
