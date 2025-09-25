import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LucideAngularModule, WalletMinimal } from 'lucide-angular';
import { NotificationContainerComponent } from '@shared/components/notification-container/notification-container.component';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    LucideAngularModule,
    NotificationContainerComponent,
    LoadingSpinnerComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class AppComponent {
  readonly WalletMinimal = WalletMinimal;
  protected readonly title = signal('NttDataTest');
}
