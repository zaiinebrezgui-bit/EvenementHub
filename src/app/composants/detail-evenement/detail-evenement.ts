import { Component, Input } from '@angular/core';
import {Evenement} from '../../modeles/evenement';
import { DatePipe } from '@angular/common';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';
@Component({
  imports: [DatePipe, BadgeCategorie, EtatPlacesPipe],
  selector: 'app-detail-evenement',
  styleUrl: './detail-evenement.css',
  templateUrl: './detail-evenement.html',
})
export class DetailEvenement {
  @Input() evenement: Evenement | null = null;
  //calculer le taux de réservation
  get taux(): number {
    if (!this.evenement) {
      return 0;
    }
    return Math.round((this.evenement.placesReservees / this.evenement.capacite) * 100);
  }
  //calculer les places restantes
  get restantes(): number {
    return this.evenement ? this.evenement.capacite - this.evenement.placesReservees : 0;
  }
}
