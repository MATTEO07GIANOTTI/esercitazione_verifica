import { Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private keycloak = new Keycloak({
    url: environment.keycloak.url,
    realm: environment.keycloak.realm,
    clientId: environment.keycloak.clientId
  });

  async init(): Promise<void> {
    await this.keycloak.init({
      onLoad: 'login-required',
      checkLoginIframe: false
    });
  }

  get token(): string {
    return this.keycloak.token ?? '';
  }

  get username(): string {
    return this.keycloak.tokenParsed?.preferred_username ?? '';
  }

  hasRole(role: 'docente' | 'studente'): boolean {
    return this.keycloak.hasRealmRole(role);
  }

  logout(): Promise<void> {
    return this.keycloak.logout({ redirectUri: window.location.origin });
  }
}
