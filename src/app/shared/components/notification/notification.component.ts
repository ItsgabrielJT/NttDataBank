import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, CheckCircle, AlertCircle, AlertTriangle, X } from 'lucide-angular';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface NotificationConfig {
  type: NotificationType;
  title: string;
  message: string;
  duration?: number; // en milisegundos, 0 = no auto-close
  showCloseButton?: boolean;
  position?:
    | 'top-right'
    | 'top-left'
    | 'bottom-right'
    | 'bottom-left'
    | 'top-center'
    | 'bottom-center';
}

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
})
export class NotificationComponent implements OnInit, OnDestroy {
  readonly CheckCircle = CheckCircle;
  readonly AlertCircle = AlertCircle;
  readonly AlertTriangle = AlertTriangle;
  readonly X = X;

  @Input() config: NotificationConfig = {
    type: 'info',
    title: '',
    message: '',
    duration: 5000,
    showCloseButton: true,
    position: 'top-right',
  };

  @Output() closed = new EventEmitter<void>();
  @Output() clicked = new EventEmitter<void>();

  isVisible = false;
  private autoCloseTimer?: number;

  ngOnInit(): void {
    // Mostrar la notificación con una pequeña animación
    setTimeout(() => {
      this.isVisible = true;
    }, 100);

    // Auto-cerrar si tiene duración
    if (this.config.duration && this.config.duration > 0) {
      this.autoCloseTimer = window.setTimeout(() => {
        this.close();
      }, this.config.duration);
    }
  }

  ngOnDestroy(): void {
    if (this.autoCloseTimer) {
      clearTimeout(this.autoCloseTimer);
    }
  }

  close(): void {
    this.isVisible = false;
    // Esperar a que termine la animación antes de emitir el evento
    setTimeout(() => {
      this.closed.emit();
    }, 300);
  }

  onClick(): void {
    this.clicked.emit();
  }

  get notificationClasses(): string {
    const classes = [
      'notification',
      `notification-${this.config.type}`,
      `notification-${this.config.position}`,
    ];

    if (this.isVisible) {
      classes.push('notification-visible');
    }

    return classes.join(' ');
  }

  get icon(): any {
    switch (this.config.type) {
      case 'success':
        return this.CheckCircle;
      case 'error':
        return this.AlertCircle;
      case 'warning':
        return this.AlertTriangle;
      case 'info':
      default:
        return this.AlertCircle;
    }
  }

  get typeLabel(): string {
    switch (this.config.type) {
      case 'success':
        return 'Éxito';
      case 'error':
        return 'Error';
      case 'warning':
        return 'Advertencia';
      case 'info':
      default:
        return 'Información';
    }
  }
}
