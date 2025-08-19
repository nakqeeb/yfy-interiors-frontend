import { Component } from '@angular/core';
import { ButtonTextComponent } from "../../shared/components/button-text/button-text.component";

@Component({
  selector: 'app-blog',
  imports: [ButtonTextComponent],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent {
  blogs = [
    { id: 1, img: "images/Living-Room3.jpg", title: "7 ways to decor your home", link: "blog/1" },
    { id: 2, img: "images/kitchen.jpg", title: "Kitchen organization", link: "blog/2" },
    { id: 3, img: "images/bedroom.jpg", title: "Decor your bedroom", link: "blog/3" },
  ]
}
