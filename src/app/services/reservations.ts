import { Injectable, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
@Injectable({ providedIn: 'root' })
export class Reservations {
  private evenements = inject(Evenements);
  private _liste = signal<Reservation[]>([]);
  readonly liste = this._liste.asReadonly();
  ajouter(reservation: Reservation) {
    const ids = this._liste().map(r => r.id);
    const nouvelle = { ...reservation, id: Math.max(0, ...ids) + 1 };
    this._liste.update(l => [...l, nouvelle]);
    this.evenements.modifierPlaces(nouvelle.evenementId, nouvelle.nbPlaces);
  }
  annuler(id: number) {
    const reservation = this._liste().find(r => r.id === id);
    if (!reservation) {
      return;
    }
    this._liste.update(l => l.filter(r => r.id !== id));
    this.evenements.modifierPlaces(reservation.evenementId, -reservation.nbPlaces);
  }
  estReservee(evenementId: number, email: string): boolean {
    return this._liste().some(r => r.evenementId === evenementId && r.email === email);
  }
  deUtilisateur(email: string): Reservation[] {
    return this._liste().filter(r => r.email === email);
  }
}
