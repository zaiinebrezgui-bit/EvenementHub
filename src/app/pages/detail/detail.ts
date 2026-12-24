import { Component,Input,inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Evenement } from '../../modeles/evenement';
import { DetailEvenement } from '../../composants/detail-evenement/detail-evenement';
import { Session } from '../../services/session';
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
  @Input() id = '';
  get evenement(): Evenement | undefined {
  return this.evenements.trouver(Number(this.id));
  }
  get complet(): boolean {
    return this.evenement !== undefined && this.evenement.placesReservees >= this.evenement.capacite;
  }
  get termine(): boolean {
    return this.evenement !== undefined && this.evenement.date.getTime() < Date.now();
  }
  get dejaReserve(): boolean {
    const e = this.evenement;
    const u = this.session.utilisateur();
    return e !== undefined && u !== null && this.reservations.estReservee(e.id, u.email);
  }
}
