import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnDestroy,
  computed,
  signal,
} from '@angular/core';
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

  private _config = signal<NotificationConfig>({
    type: 'info',
    title: '',
    message: '',
    duration: 5000,
    showCloseButton: true,
    position: 'top-right',
  });

  @Input() set config(value: NotificationConfig) {
    this._config.set(value);
  }
  get config(): NotificationConfig {
    return this._config();
  }

  @Output() closed = new EventEmitter<void>();
  @Output() clicked = new EventEmitter<void>();

  private _isVisible = signal(false);
  private autoCloseTimer?: number;

  get isVisible(): boolean {
    return this._isVisible();
  }

  readonly notificationClasses = computed(() => {
    const classes = [
      'notification',
      `notification-${this.config.type}`,
      `notification-${this.config.position}`,
    ];

    if (this._isVisible()) {
      classes.push('notification-visible');
    }

    return classes.join(' ');
  });

  readonly icon = computed(() => {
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
  });

  readonly typeLabel = computed(() => {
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
  });

  ngOnInit(): void {
    setTimeout(() => {
      this._isVisible.set(true);
    }, 100);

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
    this._isVisible.set(false);
    setTimeout(() => {
      this.closed.emit();
    }, 300);
  }

  onClick(): void {
    this.clicked.emit();
  }
}
