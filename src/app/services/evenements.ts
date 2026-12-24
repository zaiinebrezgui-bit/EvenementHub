//signal : permet de créer une donnée réactive
import { Injectable, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';
//@Injectable:décorateur qui indique qu'une classe peut être utilisée avec le système d'injection de dépendances d'Angular
//providedIn: 'root':indique qu'Angular fournit automatiquement ce service à l'échelle de toute l'application
@Injectable({ providedIn: 'root' })
export class Evenements {
  //créer un signal privé contenant la liste des événements initiaux
  private _liste = signal<Evenement[]>(EVENEMENTS);
  //créer une version en lecture seule du signal
  readonly liste = this._liste.asReadonly();//permet aux composants de lire sans modifier
  //rechercher un événement à partir de son identifiant
  trouver(id: number): Evenement | undefined {
    return this._liste().find(e => e.id === id);
  }
  //ajouter un nouvel événement à la liste
  ajouter(evenement: Evenement): Evenement {
    const ids = this._liste().map(e => e.id);
    const nouveau = { ...evenement, id: Math.max(0, ...ids) + 1 };
    this._liste.update(l => [...l, nouveau]);
    return nouveau;
  }
  //modifier le nombre de places déjà réservées pour un événement
  modifierPlaces(id: number, difference: number) {
    this._liste.update(l =>
      l.map(e => e.id === id ? { ...e, placesReservees: e.placesReservees + difference } : e)
    );
  }
}