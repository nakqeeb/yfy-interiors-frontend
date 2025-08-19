import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-button-text',
  imports: [],
  templateUrl: './button-text.component.html',
  styleUrl: './button-text.component.css'
})
export class ButtonTextComponent {
  text = input.required<string>();
}
