import { Component} from '@angular/core';
import { EnTete } from './composants/en-tete/en-tete';//pour afficher l'en tete
import { PiedPage } from './composants/pied-page/pied-page';//pour afficher le pied de page
import { RouterOutlet } from '@angular/router';//pour afficher les differentes pages
@Component({
  imports: [EnTete,RouterOutlet , PiedPage],
  selector: 'app-root',//nom de la balise HTML
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

}
