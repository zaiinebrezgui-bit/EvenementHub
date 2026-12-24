import { Component,inject } from '@angular/core';
import { ReactiveFormsModule,FormControl,FormGroup ,Validators} from '@angular/forms';
//importer le validateur qui vérifie que la date est dans le futur
import { dateFuture } from '../../validateurs/date-future';
import { Router} from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Categorie } from '../../modeles/evenement';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-nouvel-evenement',
  styleUrl: './nouvel-evenement.css',
  templateUrl: './nouvel-evenement.html',
})
export class NouvelEvenement {
  //récupérer le service Evenements pour ajouter un nouvel événement
  private evenements = inject(Evenements);
  //récupérer Router pour rediriger après la publication
  private router = inject(Router);
  confirmation = '';
  form = new FormGroup({
    titre: new FormControl('', [Validators.required, Validators.minLength(5), Validators.maxLength(60)]),
    description: new FormControl('', [Validators.required, Validators.minLength(20)]),
    categorie: new FormControl('', [Validators.required]),
    club: new FormControl('', [Validators.required]),
    lieu: new FormControl('', [Validators.required]),
    date: new FormControl('', [Validators.required, dateFuture]),
    capacite: new FormControl(10, [Validators.required, Validators.min(5), Validators.pattern(/^[0-9]+$/)]),
    gratuit: new FormControl(false),
  });
  get titre() { 
    return this.form.controls.titre; 
  }
  get description() { 
    return this.form.controls.description; 
  }
  get categorie() { 
    return this.form.controls.categorie; 
  }
  get club() { 
    return this.form.controls.club; 
  }
  get lieu() { 
    return this.form.controls.lieu; 
  }
  get date() { 
    return this.form.controls.date; 
  }
  get capacite() { 
    return this.form.controls.capacite; 
  }
  //la méthode qui sera exécutée lors de la soumission du formulaire
  envoyer() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // Récupérer toutes les valeurs saisies dans le formulaire
    const v = this.form.getRawValue();
    const cree = this.evenements.ajouter({
      id: 0,
      titre: v.titre ?? '',
      description: v.description ?? '',
      categorie: v.categorie as Categorie,
      club: v.club ?? '',
      date: new Date(v.date ?? ''),
      lieu: v.lieu ?? '',
      capacite: v.capacite ?? 5,
      placesReservees: 0,
      gratuit: v.gratuit ?? false,
    });
    this.router.navigateByUrl('/evenements/' + cree.id);
  }
}
