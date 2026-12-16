//pipe de filtrage permet de rechercher et selectionner certains evenements
import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';
@Pipe({
  name: 'filtreEvenements',//nom du pipe
})
//creer classe qui presente le pipe
//implements PipeTransform oblige la classe à avoir une méthode transform()
export class FiltreEvenementsPipe implements PipeTransform {
  //la methode transform recoit 3 paramètres
  // evenements:tableau des evenements
  // recherche:texte saisie par l'utilisateur
  // categorie: choisie par l'utilisateur
  //retourne un tableau d'evenements filtrés
  transform(evenements: Evenement[], recherche: string, categorie: string): Evenement[] {
    //transforme le texte de recherche en miniscule pour rendre la recherche insensible aux majus et minus
    const q= recherche.toLowerCase();
    //filter() parcourt tous les evenements du tableau
    return evenements.filter(e=>
      //condition1:le titre ou le nom du club contient texte recherché
      (e.titre.toLowerCase().includes(q)||
      e.club.toLowerCase().includes(q))&&
      //condition2:conserve toutes les categories si categorie='toutes'
      //sinon on conserve uniquement les evenements de la categorie choisie
      (categorie==='toutes'|| e.categorie===categorie));
  }
}
