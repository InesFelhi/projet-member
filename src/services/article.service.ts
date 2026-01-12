import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Publication } from 'src/Models/Publication';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  // URL de base de ton backend Spring Boot
  private baseUrl = 'http://localhost:9000/PUBLICATION-SERVICE/publications';

  constructor(private httpClient: HttpClient) { }

  // Récupérer tous les articles
  GetAllArticles(): Observable<Publication[]> {
    return this.httpClient.get<Publication[]>(this.baseUrl);
  }

  // Ajouter un article
  addArticle(a: Publication): Observable<Publication> {
    return this.httpClient.post<Publication>(this.baseUrl, a);
  }

  // Supprimer un article
  deleteArticle(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/${id}`);
  }

  // Récupérer un article par ID
  getArticleById(id: number): Observable<Publication> {
    return this.httpClient.get<Publication>(`${this.baseUrl}/${id}`);
  }

  // Modifier un article
  editArticle(id: number, pub: Publication): Observable<Publication> {
    return this.httpClient.put<Publication>(`${this.baseUrl}/${id}`, pub);
  }
}
