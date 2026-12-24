import { Component,inject,Input } from '@angular/core';
import { FormControl,FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-connexion',
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
})
export class Connexion {
  private session = inject(Session);
  private router = inject(Router);
  @Input() retour = '';
  erreur = '';
  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    motDePasse: new FormControl('', [Validators.required]),
  });
  get email() { 
    return this.form.controls.email; 
  }
  get motDePasse() { 
    return this.form.controls.motDePasse; 
  }
  seConnecter() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { email, motDePasse } = this.form.getRawValue();
    if (this.session.connecter(email ?? '', motDePasse ?? '')) {
      this.router.navigateByUrl(this.retour || '/evenements');
    } else {
      this.erreur = 'Identifiants incorrects.';
    }
  }
}
