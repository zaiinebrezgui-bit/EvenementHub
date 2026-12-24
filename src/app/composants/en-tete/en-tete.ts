import { Component } from '@angular/core';
//RouterLink pour naviguer entre les pages
//RouterLinkActive pour ajouter une classe au lien actif
//Router pour effectuer une navigation depuis TypeScript
import { RouterLink,RouterLinkActive, Router} from '@angular/router';
//inject pour injecter les services
import { inject } from '@angular/core';
//Session pour gérer la connexion
import { Session } from '../../services/session';
//Reservations pour gérer les réservations
import { Reservations } from '../../services/reservations';
@Component({
  imports: [RouterLink,RouterLinkActive],
  selector: 'app-en-tete',
  styleUrl: './en-tete.css',
  templateUrl: './en-tete.html',
})
export class EnTete {
  //injecter le service Session pour accéder à l'utilisateur connecté
  session=inject(Session);
  //injecter le service Reservations pour accéder aux réservations
  reservations = inject(Reservations);
  //injecter Router pour effectuer une navigation
  private router=inject(Router);
  //méthode qui permet de déconnecter l'utilisateur
  deconnecter(){
    //appeler la methode de déconnexion du service Session
    this.session.deconnecter();
    //rediriger l'utilisateur vers la liste des événements
    this.router.navigateByUrl('/evenements');
  }
  //retourne le nombre de réservations de l'utilisateur
  get nbReservations(): number {
    //recuperer l'utilisateur actuellement connecté
    const u = this.session.utilisateur();
    //si un utilisateur existe compter ses réservations Sinon retourner 0
    //deUtilisateur(u.email):récupère les réservations de cet utilisateur
    //.length : compte le nombre de réservations
    return u ? this.reservations.deUtilisateur(u.email).length : 0;
  }
}
