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
  session = inject(Session);
  evenements = inject(Evenements);
  reservations = inject(Reservations);
  get mesReservations(): Reservation[] {
    return this.reservations.deUtilisateur(this.session.utilisateur()?.email ?? '');
  }
}
