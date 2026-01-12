import { Component, Inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Title } from '@angular/platform-browser';
import { EvtService } from 'src/services/evt.service';

@Component({
  selector: 'app-modal-evt',
  templateUrl: './modal-evt.component.html',
  styleUrls: ['./modal-evt.component.css']
})
export class ModalEvtComponent {
  form!:FormGroup
  constructor(private dialogRef: MatDialogRef<ModalEvtComponent> , @Inject(MAT_DIALOG_DATA) data:any, private Es:EvtService)
  //la boite accepte injection et recoit les donnes dans la variable data
  {
    if(data){
    this.Es.getEventById(data).subscribe((E)=>{
      this.form = new FormGroup({
      titre: new FormControl(E.titre),
      dateDebut: new FormControl(E.dateDebut),
      dateFin: new FormControl(E.dateDebut),
      lieu: new FormControl(E.lieu),
    }) 
    
    })

    }else{

    this.form = new FormGroup({
      titre: new FormControl(null),
      dateDebut: new FormControl(null),
      dateFin: new FormControl(null),
      lieu: new FormControl(null),
    }) }
  }
  save() {
        this.dialogRef.close(this.form.value);
    }

    close() {
        this.dialogRef.close();
    }

}
