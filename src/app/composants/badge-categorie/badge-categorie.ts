//afficher la catégorie d'un evenement sous forme de badge
import { Component ,input,Input} from '@angular/core';
//on ajoute UpperCasePipe pour pouvoir l'utiliser dans le HTML
import { UpperCasePipe } from '@angular/common';
@Component({
  imports: [UpperCasePipe],
  selector: 'app-badge-categorie',
  styleUrl: './badge-categorie.css',
  templateUrl: './badge-categorie.html',
})
export class BadgeCategorie {
  //valeur initiale est une chaîne vide
  @Input() categorie='';
}
