//Rôle:vérifier que l'utilisateur saisit au moins deux mots prénom et nom
import { AbstractControl, ValidationErrors } from '@angular/forms';
// Créer un validateur personnalisé appelé nomComplet
export function nomComplet(control: AbstractControl): ValidationErrors | null {
  //couper le texte en mots (séparés par des espaces), sans les mots vides
  const mots = (control.value ?? '').trim().split(/\s+/).filter(Boolean);
  //au moins 2 mots : prénom et nom
  return mots.length >= 2 ? null : { nomComplet: true };
}