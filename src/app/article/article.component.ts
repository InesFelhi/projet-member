import { Component, OnInit } from '@angular/core';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { ArticleService } from 'src/services/article.service';
@Component({
  selector: 'app-article',
  templateUrl: './article.component.html',
  styleUrls: ['./article.component.css']
})
export class ArticleComponent implements OnInit{
displayedColumns: string[] = ['1', '2', '3', '4','5','6','7'];
dataSourse:any[]=[]

constructor(private AS:ArticleService , private dialog: MatDialog) {
    
  }
ngOnInit(){
    this.AS.GetAllArticles().subscribe((res)=>{
      this.dataSourse = res 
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
      this.AS.deleteArticle(id).subscribe(()=>{
      this.AS.GetAllArticles().subscribe((res)=>{
      this.dataSourse = res 
    })
    })
     }
    });
    
    
  }
}
