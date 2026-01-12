import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Member } from 'src/Models/Member';
import { MemberServiceService } from 'src/services/member-service.service';

@Component({
  selector: 'app-member-form',
  templateUrl: './member-form.component.html',
  styleUrls: ['./member-form.component.css']
})
export class MemberFormComponent implements OnInit {
  // declaration de form 
  form!: FormGroup; // lorsque on declare variable il faut ajouter un valeur initiale si on ne connait pas le type on ajoute ! (any : represente tous les type)
  
  // initialisation des donnes 
  constructor(
    private MS: MemberServiceService, 
    private router: Router, 
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit() {
    // 1. recuperer la route active 
    // capture d'image puis fragmente puis cherche puis recupere
    const idCourant = this.activatedRoute.snapshot.params['id'];

    // 2. chercher id 
    // 3. si id existe => edit 
    if (idCourant) {
      this.MS.getMemberById(+idCourant).subscribe((res: Member) => {
        this.form = new FormGroup({
          cin: new FormControl(res.cin, Validators.required),
          nom: new FormControl(res.nom, Validators.required),
          prenom: new FormControl(res.prenom, Validators.required),
          type: new FormControl(res.type, Validators.required),
          email: new FormControl(res.email, [Validators.required, Validators.email]),
          dateNaissance: new FormControl(res.dateNaissance, Validators.required),
          cv: new FormControl(res.cv, Validators.required),
        });
      });
    } else {
      // 4. else je suis create
      this.form = new FormGroup({
        cin: new FormControl(null, [Validators.required]),
        nom: new FormControl(null, Validators.required),
        prenom: new FormControl(null, Validators.required),
        type: new FormControl(null, Validators.required),
        email: new FormControl(null, [Validators.required, Validators.email]),
        dateNaissance: new FormControl(null, Validators.required),
        cv: new FormControl(null, Validators.required),
      });
    }
  }

  // recuperation des donnes 
  sub() {
    const idCourant = this.activatedRoute.snapshot.params['id'];

    if (idCourant) {
      // si id existe => edit
      this.MS.editMember(+idCourant, this.form.value).subscribe(() => {
        this.router.navigate(['/member']);
      });
    } else {
      // sinon => create
      this.MS.addMember(this.form.value).subscribe(() => {
        this.router.navigate(['/member']);
      });
    }
  }
}
