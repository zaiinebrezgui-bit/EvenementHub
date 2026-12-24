import { Injectable,signal} from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';
import { COMPTES } from '../donnees/comptes';
@Injectable({providedIn:'root'})
export class Session {
  // Créer un signal privé contenant l'utilisateur connecté
  // null si personne n'est connecté
  private _utilisateur = signal<Utilisateur | null>(null);
  readonly utilisateur = this._utilisateur.asReadonly();
  //vérifie si un utilisateur est connecté
  estConnecte(): boolean {
    return this.utilisateur() !== null;
  }
  //récupère le rôle de l'utilisateur connecté
  role(): string | null {
    return this.utilisateur()?.role ?? null;
  }
  //Vérifie les identifiants et connecte l'utilisateur
  connecter(email: string, motDePasse: string): boolean {
    const compte = COMPTES.find(c => c.email === email && c.motDePasse === motDePasse);
    if (!compte) {
      return false;
    }
    this._utilisateur.set({ email: compte.email, nom: compte.nom, role: compte.role });
    return true;
  }
  //déconnecter l'utilisateur
  deconnecter() {
    this._utilisateur.set(null);
  }
}
