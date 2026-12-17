import { Component,Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENEMENTS } from '../../donnees/evenements';
import { Evenement } from '../../modeles/evenement';
import { DetailEvenement } from '../../composants/detail-evenement/detail-evenement';
@Component({
  imports: [DetailEvenement, RouterLink],
  selector: 'app-detail',
  styleUrl: './detail.css',
  templateUrl: './detail.html',
})
export class Detail {
  @Input() id = '';
  get evenement(): Evenement | undefined {
    return EVENEMENTS.find(e => e.id === Number(this.id));
  }
  get complet(): boolean {
    return this.evenement !== undefined && this.evenement.placesReservees >= this.evenement.capacite;
  }
  get termine(): boolean {
    return this.evenement !== undefined && this.evenement.date.getTime() < Date.now();
  }
}
