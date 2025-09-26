import { Component, ViewContainerRef, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '@app/shared/services/notification.service';

@Component({
  selector: 'app-notification-container',
  standalone: true,
  imports: [CommonModule],
  template: '',
  styles: [
    `
      :host {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1000;
      }
    `,
  ],
})
export class NotificationContainerComponent implements OnInit, OnDestroy {
  constructor(
    private viewContainerRef: ViewContainerRef,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.notificationService.setContainer(this.viewContainerRef);
  }

  ngOnDestroy(): void {
    this.notificationService.clear();
  }
}
