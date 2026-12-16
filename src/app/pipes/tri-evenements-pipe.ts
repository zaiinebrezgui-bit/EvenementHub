//pipe qui permet de trier les evenements selon 3 criters 
//dateAsc: de plus ancien au plus recent
//dateDesc: de plus recent au plus ancien
//places: de plus grand nombre de places restantes au plus petit
import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';
@Pipe({
  name: 'triEvenements',
})
export class TriEvenementsPipe implements PipeTransform {
  //la methode transform reçoit
  //evenements:le tableau des événements
  //critere: le type de tri choisi(dateAsc/dateDesc/places)
  //par dfaut le tri se fait par date croissante
  //La méthode retourne un tableau d'evenements
  transform(evenements: Evenement[], critere: 'dateAsc' | 'dateDesc' | 'places' = 'dateAsc'): Evenement[] {
    //copie du tableau original
    const copie=[...evenements];
    //si le critere choisit est le nombre de places restantes
    if (critere==='places'){
      //on trie de plus grand nombre de places restantes au plus petit
      return copie.sort((a,b)=>(b.capacite - b.placesReservees) - (a.capacite - a.placesReservees));
    }
    //si le critere n'est pas places on trie par ordre croissante
    copie.sort((a,b)=>a.date.getTime() - b.date.getTime());
    //si le critere est "dateDesc" on inverse l'ordre du tableau
    //sinon on retourne le tableau deja trie par date croissante
    return critere==='dateDesc' ? copie.reverse():copie;
  }
}
