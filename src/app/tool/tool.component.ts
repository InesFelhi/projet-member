import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { ToolService } from 'src/services/tool.service';
import { Outil } from 'src/Models/Outil';
@Component({
  selector: 'app-tool',
  templateUrl: './tool.component.html',
  styleUrls: ['./tool.component.css']
})
export class ToolComponent implements OnInit {

  displayedColumns: string[] = ['1', '2', '3', '4'];
  dataSourse: Outil[] = [];

  constructor(private toolService: ToolService, private dialog: MatDialog) { }

  ngOnInit(): void {
    this.loadTools();
  }

  loadTools(): void {
    this.toolService.getAllTools().subscribe((res: Outil[]) => {
      this.dataSourse = res;
    });
  }

  delete(id: string): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      height: '300px',
      width: '300px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.toolService.deleteTool(id).subscribe(() => {
          this.loadTools();
        });
      }
    });
  }
}
