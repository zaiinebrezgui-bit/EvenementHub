import { Injectable, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
//importer le service Evenements pour modifier les places réservées
import { Evenements } from './evenements';
@Injectable({ providedIn: 'root' })
export class Reservations {
  //récupérer le service Evenements pour pouvoir utiliser ses méthodes
  private evenements = inject(Evenements);
  //signal privé contenant un tableau de réservations
  private _liste = signal<Reservation[]>([]);
  // Créer une version en lecture seule du signal
  readonly liste = this._liste.asReadonly();
  //Ajouter une réservation et augmenter les places réservées
  ajouter(reservation: Reservation) {
    const ids = this._liste().map(r => r.id);
    const nouvelle = { ...reservation, id: Math.max(0, ...ids) + 1 };
    this._liste.update(l => [...l, nouvelle]);
    this.evenements.modifierPlaces(nouvelle.evenementId, nouvelle.nbPlaces);
  }
  //Supprimer une réservation et libérer les places
  annuler(id: number) {
    const reservation = this._liste().find(r => r.id === id);
    if (!reservation) {
      return;
    }
    this._liste.update(l => l.filter(r => r.id !== id));
    this.evenements.modifierPlaces(reservation.evenementId, -reservation.nbPlaces);
  }
  //Vérifier si un étudiant a déjà réservé un événement
  estReservee(evenementId: number, email: string): boolean {
    return this._liste().some(r => r.evenementId === evenementId && r.email === email);
  }
  //Récupérer les réservations d'un étudiant
  deUtilisateur(email: string): Reservation[] {
    return this._liste().filter(r => r.email === email);
  }
}
