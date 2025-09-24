import { Injectable, ComponentRef, ViewContainerRef, TemplateRef } from '@angular/core';
import {
  NotificationComponent,
  NotificationConfig,
} from '../components/notification/notification.component';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private notifications: ComponentRef<NotificationComponent>[] = [];
  private container?: ViewContainerRef;

  setContainer(container: ViewContainerRef): void {
    this.container = container;
  }

  show(config: NotificationConfig): ComponentRef<NotificationComponent> {
    if (!this.container) {
      console.warn('NotificationService: Container not set. Call setContainer() first.');
      return null as any;
    }

    const componentRef = this.container.createComponent(NotificationComponent);
    componentRef.instance.config = config;

    // Manejar el cierre de la notificación
    componentRef.instance.closed.subscribe(() => {
      this.removeNotification(componentRef);
    });

    this.notifications.push(componentRef);
    return componentRef;
  }

  success(title: string, message: string, duration = 5000): ComponentRef<NotificationComponent> {
    return this.show({
      type: 'success',
      title,
      message,
      duration,
      showCloseButton: true,
      position: 'top-right',
    });
  }

  error(title: string, message: string, duration = 0): ComponentRef<NotificationComponent> {
    return this.show({
      type: 'error',
      title,
      message,
      duration, // Los errores no se cierran automáticamente
      showCloseButton: true,
      position: 'top-right',
    });
  }

  warning(title: string, message: string, duration = 7000): ComponentRef<NotificationComponent> {
    return this.show({
      type: 'warning',
      title,
      message,
      duration,
      showCloseButton: true,
      position: 'top-right',
    });
  }

  info(title: string, message: string, duration = 5000): ComponentRef<NotificationComponent> {
    return this.show({
      type: 'info',
      title,
      message,
      duration,
      showCloseButton: true,
      position: 'top-right',
    });
  }

  clear(): void {
    this.notifications.forEach(notification => {
      notification.destroy();
    });
    this.notifications = [];
  }

  private removeNotification(componentRef: ComponentRef<NotificationComponent>): void {
    const index = this.notifications.indexOf(componentRef);
    if (index > -1) {
      this.notifications.splice(index, 1);
    }
    componentRef.destroy();
  }
}
