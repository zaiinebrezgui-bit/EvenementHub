import { Component,inject,Input } from '@angular/core';
//FormControl:représente un champ du formulaire
//FormGroup:regroupe plusieurs champs dans un seul formulaire
//ReactiveFormsModule:permet d'utiliser les formulaires réactifs dans le HTML
//Validators:contient des règles de validation
import { FormControl,FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
//permet de naviguer entre les pages
import { Router } from '@angular/router';
import { Session } from '../../services/session';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-connexion',
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
})
export class Connexion {
  //récupère le service Session pour vérifier les identifiants
  private session = inject(Session);
  //récupère le Router pour rediriger l'utilisateur après la connexion
  private router = inject(Router);
  @Input() retour = '';
  erreur = '';
  //créer le formulaire avec deux champs : email et motDePasse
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
  //la méthode exécutée lors de la soumission du formulaire
  seConnecter() {
    if (this.form.invalid) {
      //Marquer tous les champs comme touchés pour afficher les erreurs
      this.form.markAllAsTouched();
      return;
    }
    const { email, motDePasse } = this.form.getRawValue();
    //appeler la méthode connecter() du service Session pour vérifier les identifiants
    if (this.session.connecter(email ?? '', motDePasse ?? '')) {
      //si la connexion réussit rediriger vers la page demandée
      //si aucune page de retour n'est indiquée rediriger vers /evenements
      this.router.navigateByUrl(this.retour || '/evenements');
    } else {
      //si les identifiants sont incorrects afficher un message d'erreur
      this.erreur = 'Identifiants incorrects.';
    }
  }
}
