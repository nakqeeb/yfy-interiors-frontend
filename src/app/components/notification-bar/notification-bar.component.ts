import { Component } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-notification-bar',
  standalone: true,
  templateUrl: './notification-bar.component.html',
  styleUrls: ['./notification-bar.component.css'],
  animations: [
    trigger('fadeUp', [
      transition(':leave', [
        animate('400ms ease', style({ opacity: 0, transform: 'translateY(-20px)' }))
      ]),
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-20px)' }),
        animate('400ms ease', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class NotificationBarComponent {
  isVisible: boolean = true;

  handleClose() {
    this.isVisible = false;
  }
}
