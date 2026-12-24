import { Component,Input,inject } from '@angular/core';
//importer RouterLink pour créer des liens de navigation
import { RouterLink } from '@angular/router';
//importer le service qui gère les événements
import { Evenements } from '../../services/evenements';
//importer l'interface qui définit la structure d'un événement
import { Evenement } from '../../modeles/evenement';
//importer le composant qui affiche les détails d'un événement
import { DetailEvenement } from '../../composants/detail-evenement/detail-evenement';
//importer le service qui gère la session de l'utilisateur
import { Session } from '../../services/session';
//importer le service qui gère les réservations
import { Reservations } from '../../services/reservations';
@Component({
  imports: [DetailEvenement, RouterLink],
  selector: 'app-detail',
  styleUrl: './detail.css',
  templateUrl: './detail.html',
})
export class Detail {
  private evenements = inject(Evenements);
  private reservations = inject(Reservations);
  private session = inject(Session);
  //recevoir l'identifiant de l'événement depuis l'URL
  @Input() id = '';
  //recherche et retourne l'événement correspondant à l'identifiant
  get evenement(): Evenement | undefined {
  return this.evenements.trouver(Number(this.id));
  }
  //vérifie si l'événement est complet
  get complet(): boolean {
    return this.evenement !== undefined && this.evenement.placesReservees >= this.evenement.capacite;
  }
  //vérifie si la date de l'événement est déjà passée
  get termine(): boolean {
    return this.evenement !== undefined && this.evenement.date.getTime() < Date.now();
  }
  //vérifie si l'utilisateur connecté a déjà réservé cet événement
  get dejaReserve(): boolean {
    const e = this.evenement;
    const u = this.session.utilisateur();
    return e !== undefined && u !== null && this.reservations.estReservee(e.id, u.email);
  }
}
