import { Injectable,signal} from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';
import { COMPTES } from '../donnees/comptes';
@Injectable({providedIn:'root'})
export class Session {
  private _utilisateur = signal<Utilisateur | null>(null);
  readonly utilisateur = this._utilisateur.asReadonly();
  estConnecte(): boolean {
    return this.utilisateur() !== null;
  }
  role(): string | null {
    return this.utilisateur()?.role ?? null;
  }
  connecter(email: string, motDePasse: string): boolean {
    const compte = COMPTES.find(c => c.email === email && c.motDePasse === motDePasse);
    if (!compte) {
      return false;
    }
    this._utilisateur.set({ email: compte.email, nom: compte.nom, role: compte.role });
    return true;
  }
  deconnecter() {
    this._utilisateur.set(null);
  }
}
