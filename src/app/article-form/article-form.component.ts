import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticleService } from 'src/services/article.service';
@Component({
  selector: 'app-article-form',
  templateUrl: './article-form.component.html',
  styleUrls: ['./article-form.component.css']
})
export class ArticleFormComponent implements OnInit{
  form!:FormGroup
  constructor(private AS:ArticleService,private router :Router , private activatedRoute:ActivatedRoute){

  }
  ngOnInit(){
    // 1. recuperer la route active 
    // capture d'image puis fragmente puis cherche puis recupere
    const idCourant =this.activatedRoute.snapshot.params['id']
    //2. chercher id 
    //.3 si id existe => edit 
    if(idCourant){
      this.AS.getArticleById(idCourant).subscribe((res)=>{
        this.form = new FormGroup({
        titre: new FormControl(res.titre ),
        type: new FormControl(res.type),
        dateApparition: new FormControl(res.dateApparition),
        lien: new FormControl(res.lien),
        sourcePdf: new FormControl(res.sourcePdf),
       })
      })
    }else{
    
    //4. else je suis create
       this.form = new FormGroup({
        titre: new FormControl(null ,[Validators.required]),
        type: new FormControl(null),
        dateApparition: new FormControl(null),
        lien: new FormControl(null),
        sourcePdf: new FormControl(null),
       })}

  }
  // recuperation des donnes 
  sub(){
     const idCourant =this.activatedRoute.snapshot.params['id']
      if(idCourant){
        this.AS.editArticle(idCourant,this.form.value).subscribe(()=>{
        this.router.navigate(['/articles'])
        })
      
      }else{
        this.AS.addArticle(this.form.value).subscribe(()=>{
        this.router.navigate(['/articles'])
      })
      }
      
  }

}
