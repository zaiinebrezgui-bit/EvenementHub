//AbstractControl pour accéder au champ du formulaire
//ValidationErrors pour retourner les erreurs de validation
import { AbstractControl, ValidationErrors } from '@angular/forms';
//créer un validateur personnalisé appelé dateFuture
//reçoit le champ à vérifier et retourne une erreur ou null
export function dateFuture(control: AbstractControl): ValidationErrors | null {
  //si champ vide
  if (!control.value) {
    return null; 
  }
  //comparer la date saisie avec la date et l'heure actuelles
  //si la date est future retourner null
  //sinon retourner une erreur appelée dateFuture
  return new Date(control.value).getTime() > Date.now() ? null : { dateFuture: true };
}