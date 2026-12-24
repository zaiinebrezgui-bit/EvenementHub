//inject pour recuperer un service
import { Component, inject} from '@angular/core';
//le composant qui affiche une seule carte d'evenement
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
//Evenement pour definir le type des evenements
import { Evenement } from '../../modeles/evenement';
//FormsModule pour utiliser les formulaires simples avec ngModel
import { FormsModule } from '@angular/forms';
//le pipe qui permet de filtrer les evenements
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements-pipe';
//le pipe qui permet de trier les evenements
import { TriEvenementsPipe } from '../../pipes/tri-evenements-pipe';
import { Evenements } from '../../services/evenements';
@Component({
  selector: 'app-liste',//nom de la balise html qui permet d'utiliser ce composant
  imports: [CarteEvenement,FormsModule,FiltreEvenementsPipe,TriEvenementsPipe],
  templateUrl: './liste.html', 
  styleUrl: './liste.css',  
})

export class Liste {
  //Recuperer le service Evenements pour accéder a la liste des événements
  evenements = inject(Evenements);
  //déclarer une variable pour stocker le texte recherché
  recherche = '';
  //déclarer une variable pour stocker la catégorie sélectionnée
  //par défaut toutes les categories sont affichées
  categorie = 'toutes';
  //déclarer une variable pour choisir le type de tri
  //par défaut les evenements sont triés par date croissante
  tri: 'dateAsc' | 'dateDesc' | 'places' = 'dateAsc';
  //déclarer un tableau qui contient les evenements favoris
  favoris: Evenement[] = [];
  //méthode qui permet d'ajouter un événement aux favoris
  ajouterFavori(e: Evenement) {
    //vérifier si l'événement n'existe pas déjà dans le tableau des favoris
    if (!this.favoris.includes(e)) {
      //créer un nouveau tableau contenant les anciens favoris et le nouvel événement
      this.favoris = [...this.favoris, e];
    }
  }
}