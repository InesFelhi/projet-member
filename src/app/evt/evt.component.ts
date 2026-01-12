import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Evt } from 'src/Models/Evt';
import { EvtService } from 'src/services/evt.service';
import { ModalEvtComponent } from '../modal-evt/modal-evt.component';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-evt',
  templateUrl: './evt.component.html',
  styleUrls: ['./evt.component.css']
})
export class EvtComponent implements AfterViewInit {
  //dataSource:Evt[]=[]
  displayedColumns: string[] = ['id', 'titre', 'dateDebut', 'dateFin','lieu','Action'];
  dataSource!:MatTableDataSource<Evt>
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private ES:EvtService , private dialog:MatDialog){
   this.ES.GetAllEvents().subscribe((data)=>{
    this.dataSource = new MatTableDataSource(data);
   })
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
  open(){
    // lancer la boite ModalComponent
    //this.dialog.open(ModalEvtComponent);
    let dialogRef= this.dialog.open(ModalEvtComponent);
    dialogRef.afterClosed().subscribe((EvtRecupere)=>{
      if (EvtRecupere){
        this.ES.saveEvt(EvtRecupere).subscribe(()=>{
          this.ES.GetAllEvents().subscribe((data)=>{
           this.dataSource = new MatTableDataSource(data);
        })



        })
      }
    })
  }
  openEdit(id:number){
    //lancer l'ouverture la boite ModelEvtCompo
    //et envoyer id
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = id ;
    let dialogRef = this.dialog.open(ModalEvtComponent,dialogConfig)
    // 
    dialogRef.afterClosed().subscribe((res)=>{
      // update
      this.ES.updateEvt(id , res).subscribe(()=>{
           this.ES.GetAllEvents().subscribe((data)=>{
           this.dataSource = new MatTableDataSource(data);
        })

        })
    })
  }
  delete(id:number){
      //1.lance  le boite 
      let dialogRef = this.dialog.open(ConfirmDialogComponent, {
       height: '300px',
       width: '300px',
      });
      //2.attendre le res de user 
      dialogRef.afterClosed().subscribe(result => {
       if(result){
        //3.si click = delete =>
      this.ES.deleteEvts(id).subscribe(()=>{
           this.ES.GetAllEvents().subscribe((data)=>{
           this.dataSource = new MatTableDataSource(data);
      })
      })
       }
      });
      
      
    }
  

}
