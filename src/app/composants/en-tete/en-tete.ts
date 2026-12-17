import { Component } from '@angular/core';
import { RouterLink,RouterLinkActive, Router} from '@angular/router';
import { inject } from '@angular/core';
import { Session } from '../../services/session';
@Component({
  imports: [RouterLink,RouterLinkActive],
  selector: 'app-en-tete',
  styleUrl: './en-tete.css',
  templateUrl: './en-tete.html',
})
export class EnTete {
  session=inject(Session);
  private router=inject(Router);
  deconnecter(){
    this.session.deconnecter();
    this.router.navigateByUrl('/evenements');
  }
}
