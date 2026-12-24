import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Reservation } from '../../modeles/reservation';
import { Session } from '../../services/session';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
@Component({
  selector: 'app-mes-reservations',
  imports: [DatePipe, RouterLink],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css',
})
export class MesReservations {
  //récupérer le service Session pour connaître l'utilisateur connecté
  session = inject(Session);
  //récupérer le service Evenements pour retrouver les informations des événements
  evenements = inject(Evenements);
  //récupérer le service Reservations pour consulter et annuler les réservations
  reservations = inject(Reservations);
  //getter qui retourne les réservations de l'utilisateur connecté
  get mesReservations(): Reservation[] {
    return this.reservations.deUtilisateur(this.session.utilisateur()?.email ?? '');
  }
}
