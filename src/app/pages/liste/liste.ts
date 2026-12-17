import { Component} from '@angular/core';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenement } from '../../modeles/evenement';
import { FormsModule } from '@angular/forms';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements-pipe';
import { TriEvenementsPipe } from '../../pipes/tri-evenements-pipe';
import { EVENEMENTS } from '../../donnees/evenements';
@Component({//décorateur qui permet se déclarer un composant angular
  selector: 'app-liste',//nom de la balise html qui permet d'utiliser ce composant
  imports: [CarteEvenement,FormsModule,FiltreEvenementsPipe,TriEvenementsPipe],
  templateUrl: './liste.html', 
  styleUrl: './liste.css',  
})

export class Liste {
  recherche = '';
  categorie = 'toutes';
  tri: 'dateAsc' | 'dateDesc' | 'places' = 'dateAsc';
  favoris: Evenement[] = [];
  //declaration d'un tableau qui contient les infos des evenements
  evenements:Evenement[] = EVENEMENTS;
  //méthode qui permet d'ajouter un événement aux favoris
  ajouterFavori(e: Evenement) {
    //vérifier si l'événement n'existe pas déjà dans le tableau des favoris
    if (!this.favoris.includes(e)) {
      //créer un nouveau tableau contenant les anciens favoris et le nouvel événement
      this.favoris = [...this.favoris, e];
    }
  }
}