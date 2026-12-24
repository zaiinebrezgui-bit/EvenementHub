import { Injectable, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';
@Injectable({ providedIn: 'root' })
export class Evenements {
  private _liste = signal<Evenement[]>(EVENEMENTS);
  readonly liste = this._liste.asReadonly();
  trouver(id: number): Evenement | undefined {
    return this._liste().find(e => e.id === id);
  }
  ajouter(evenement: Evenement): Evenement {
    const ids = this._liste().map(e => e.id);
    const nouveau = { ...evenement, id: Math.max(0, ...ids) + 1 };
    this._liste.update(l => [...l, nouveau]);
    return nouveau;
  }
  modifierPlaces(id: number, difference: number) {
    this._liste.update(l =>
      l.map(e => e.id === id ? { ...e, placesReservees: e.placesReservees + difference } : e)
    );
  }
}