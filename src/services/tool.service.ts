import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Outil } from 'src/Models/Outil';

@Injectable({
  providedIn: 'root'
})
export class ToolService {

  private baseUrl = 'http://localhost:9000/OUTIL-SERVICE/outils';

  constructor(private http: HttpClient) { }

  // Récupérer tous les outils
  getAllTools(): Observable<Outil[]> {
    return this.http.get<Outil[]>(this.baseUrl);
  }

  // Récupérer un outil par id
  getToolById(id: string): Observable<Outil> {
    return this.http.get<Outil>(`${this.baseUrl}/${id}`);
  }

  // Ajouter un outil
  addTool(tool: Outil): Observable<Outil> {
    return this.http.post<Outil>(this.baseUrl, tool);
  }

  // Mettre à jour un outil
  updateTool(id: string, tool: Outil): Observable<Outil> {
    return this.http.put<Outil>(`${this.baseUrl}/${id}`, tool);
  }

  // Supprimer un outil
  deleteTool(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
