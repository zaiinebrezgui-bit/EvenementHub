import { Component, Input, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Evenement } from '../../modeles/evenement';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';
import { Reservations } from '../../services/reservations';
@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation implements OnInit {
  //injecter le service Session pour récupérer l'utilisateur connecté
  private session = inject(Session);
  //injecter le service Evenements pour récupérer les informations des événements
  private evenements = inject(Evenements);
  //injecter le service Reservations pour enregistrer les réservations
  private reservations = inject(Reservations);
  //recevoir l'identifiant de l'événement à réserver
  @Input() id = '';
  confirmation = '';
  //créer le formulaire réactif avec ses quatre champs
  form = new FormGroup({
    nom: new FormControl('', [Validators.required, nomComplet]),
    telephone: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]),
    nbPlaces: new FormControl(1, [Validators.required, Validators.min(1), Validators.max(4)]),
    reglement: new FormControl(false, [Validators.requiredTrue]),
  });
  //getter qui permet de récupérer l'événement à réserver
  get evenement(): Evenement | undefined {
    return this.evenements.trouver(Number(this.id));
  }
  //getter qui calcule le nombre de places restantes
  get restantes(): number {
    const e = this.evenement;
    return e ? e.capacite - e.placesReservees : 0;
  }
  //getter qui vérifie si l'utilisateur a déjà réservé cet événement
  get dejaReserve(): boolean {
    const utilisateur = this.session.utilisateur();
    return utilisateur ? this.reservations.estReservee(Number(this.id), utilisateur.email) : false;
  }
  // Méthode exécutée automatiquement au démarrage du composant
  ngOnInit() {
    this.form.patchValue({ nom: this.session.utilisateur()?.nom ?? '' });
    this.nbPlaces.setValidators([
      Validators.required,
      Validators.min(1),
      Validators.max(4),
      placesDisponibles(this.restantes),
    ]);
    this.nbPlaces.updateValueAndValidity();
  }
  get nom() { 
    return this.form.controls.nom; 
  }
  get telephone() { 
    return this.form.controls.telephone; 
  }
  get nbPlaces() { 
    return this.form.controls.nbPlaces; 
  }
  get reglement() { 
    return this.form.controls.reglement; 
  }
  // Méthode appelée lorsque l'utilisateur valide sa réservation
  envoyer() {
    const evenement = this.evenement;
    const utilisateur = this.session.utilisateur();
    if (this.form.invalid || !evenement || !utilisateur) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.reservations.ajouter({
      id: 0,
      evenementId: evenement.id,
      email: utilisateur.email,
      nbPlaces: v.nbPlaces ?? 1,
      telephone: v.telephone ?? '',
      dateReservation: new Date(),
    });
    this.confirmation = `Merci ${v.nom} ! Votre réservation pour « ${evenement.titre} » est enregistrée.`;
    this.form.reset();
  }
}
