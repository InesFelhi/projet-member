import { Component, OnInit } from '@angular/core';
import { MemberServiceService } from 'src/services/member-service.service';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { Member } from 'src/Models/Member';

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css']
})
export class MemberComponent implements OnInit {
  constructor(private MS: MemberServiceService, private dialog: MatDialog) {}

  // colonnes correspondant au modèle Member
  displayedColumns: string[] = ['id', 'cin', 'nom', 'prenom', 'type', 'cv', 'email', 'dateNaissance', 'action'];

  dataSource: Member[] = [];

  ngOnInit() {
    this.MS.GetAllMembers().subscribe((res: Member[]) => {
      this.dataSource = res; // dateNaissance reste string
    });
  }

  delete(id: number) {
    let dialogRef = this.dialog.open(ConfirmDialogComponent, {
      height: '300px',
      width: '300px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.MS.deleteMember(id).subscribe(() => {
          this.MS.GetAllMembers().subscribe((res: Member[]) => {
            this.dataSource = res;
          });
        });
      }
    });
  }
}
