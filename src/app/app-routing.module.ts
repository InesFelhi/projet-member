import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MemberFormComponent } from './member-form/member-form.component';
import { MemberComponent } from './member/member.component';
import { LoginComponent } from './login/login.component';
import { EvtComponent } from './evt/evt.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ToolComponent } from './tool/tool.component';
import { ArticleComponent } from './article/article.component';
import { ArticleFormComponent } from './article-form/article-form.component';
import { ToolFormComponent } from './tool-form/tool-form.component';

const routes: Routes = [
  {
    path: ':id/edit',
    pathMatch:'full',// ken myal9aa path kif ma houwa ysiir matching entre path et component  
    component:MemberFormComponent
  },
  {
    path: 'create',
    pathMatch:'full',// ken myal9aa path kif ma houwa ysiir matching entre path et component  
    component:MemberFormComponent
  },
  {
    path:'member',
    pathMatch:'full',
    component:MemberComponent
    
  },
  {
    path:'events',
    pathMatch:'full',
    component:EvtComponent

  },
  {
    path:'dashboard',
    pathMatch:'full',
    component:DashboardComponent

  },
  {
    path:'articles',
    pathMatch:'full',
    component:ArticleComponent

  },
  {
    path:'tools',
    pathMatch:'full',
    component:ToolComponent

  },
  {
    path:'createArticle',
    pathMatch:'full',
    component:ArticleFormComponent

  },
  {
    path: ':id/editArticle',
    pathMatch:'full',// ken myal9aa path kif ma houwa ysiir matching entre path et component  
    component:ArticleFormComponent
  },
  {
    path:'createTool',
    pathMatch:'full',
    component:ToolFormComponent

  },
  {
    path: ':id/editTool',
    pathMatch:'full',// ken myal9aa path kif ma houwa ysiir matching entre path et component  
    component:ToolFormComponent
  },
  {
    path:'**',
    pathMatch:'full',
    component:LoginComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
