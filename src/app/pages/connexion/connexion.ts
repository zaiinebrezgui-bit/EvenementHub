import { Component,inject,Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';
@Component({
  imports: [FormsModule],
  selector: 'app-connexion',
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
})
export class Connexion {
  private session = inject(Session);
  private router = inject(Router);
  @Input() retour = '';
  email = '';
  motDePasse = '';
  erreur = '';
  seConnecter() {
    if (this.session.connecter(this.email, this.motDePasse)) {
      this.router.navigateByUrl(this.retour || '/evenements');
    } else {
      this.erreur = 'Identifiants incorrects.';
    }
  }
}
