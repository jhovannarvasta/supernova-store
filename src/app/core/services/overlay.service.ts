import { Injectable, signal } from '@angular/core';


export interface Overlay {
  title:string,
  message:string,
  type: 'confirm' | 'message',
  onAccept?: () => void,
  onCancel?: () => void
}

@Injectable({
  providedIn: 'root'
})
export class OverlayService {

  overlay = signal<Overlay | null>(null);

  constructor() { }

  show(data: Overlay) {
    this.overlay.set(data);
  }

  close() {
    this.overlay.set(null);
  }
}
