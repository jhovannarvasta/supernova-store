import { Component, effect, ElementRef, inject, ViewChild } from '@angular/core';
import { OverlayService } from '../../../core/services/overlay.service';

@Component({
  selector: 'app-overlay',
  standalone: true,
  imports: [],
  templateUrl: './overlay.component.html',
  styleUrl: './overlay.component.css'
})
export class OverlayComponent {

  overlayService = inject(OverlayService);
  @ViewChild('dialog') dialog!: ElementRef<HTMLDialogElement>;

  constructor() {
    effect(() => {
      const overlay = this.overlayService.overlay();

      if (overlay) {
        this.dialog.nativeElement.showModal();
      } else {
        this.dialog.nativeElement.close();
      }
    })
  }
  
}
