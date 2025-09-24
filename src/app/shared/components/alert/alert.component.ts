import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  LucideAngularModule,
  AlertCircle,
  CheckCircle,
  AlertTriangle,
  Info,
  X,
} from 'lucide-angular';

export type AlertType = 'success' | 'error' | 'warning' | 'info';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.scss'],
})
export class AlertComponent {
  readonly AlertCircle = AlertCircle;
  readonly CheckCircle = CheckCircle;
  readonly AlertTriangle = AlertTriangle;
  readonly Info = Info;
  readonly X = X;

  @Input() type: AlertType = 'info';
  @Input() title = '';
  @Input() message = '';
  @Input() dismissible = false;
  @Input() showIcon = true;

  isVisible = true;

  get icon(): any {
    switch (this.type) {
      case 'success':
        return this.CheckCircle;
      case 'error':
        return this.AlertCircle;
      case 'warning':
        return this.AlertTriangle;
      case 'info':
      default:
        return this.Info;
    }
  }

  get alertClasses(): string {
    const classes = ['alert', `alert-${this.type}`];

    if (this.dismissible) {
      classes.push('alert-dismissible');
    }

    return classes.join(' ');
  }

  dismiss(): void {
    this.isVisible = false;
  }
}
