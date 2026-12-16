import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'etatPlaces',
})
export class EtatPlacesPipe implements PipeTransform {
  //la methode transform recoit deux parametres
  //restantes: nombre de places restantes
  //seuil:nombre utilisé pour afficher le message d'alerte
  //par defaut seuil=5
  transform(restantes: number, seuil: number=5):string {
    if(restantes<=0){
      return 'Complet';
    }
    if(restantes===1){
      return 'Dernière place !';
    }
    if (restantes<=seuil) {
      return `Plus que ${restantes} places`;
    }
    return `${restantes} places disponibles`;
  }
}
