import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <main>
      <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <h1>Registro Elettronico</h1>
          <small>Utente: {{ auth.username }}</small>
        </div>
        <button (click)="auth.logout()">Logout</button>
      </div>
    </main>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {
  constructor(public auth: AuthService) {}
}
