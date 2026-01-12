import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Evt } from 'src/Models/Evt';

@Injectable({
  providedIn: 'root'
})
export class EvtService {

  // Base URL de ton backend Spring Boot
  private baseUrl = 'http://localhost:9000/EVENEMENT-SERVICE/evenements';

  constructor(private httpClient: HttpClient) { }

  // Récupérer tous les événements
  GetAllEvents(): Observable<Evt[]> {
    return this.httpClient.get<Evt[]>(this.baseUrl);
  }

  // Ajouter un événement
  saveEvt(e: Evt): Observable<Evt> {
    return this.httpClient.post<Evt>(this.baseUrl, e);
  }

  // Récupérer un événement par id
  getEventById(id: number): Observable<Evt> {
    return this.httpClient.get<Evt>(`${this.baseUrl}/${id}`);
  }

  // Mettre à jour un événement
  updateEvt(id: number, evt: Evt): Observable<Evt> {
    return this.httpClient.put<Evt>(`${this.baseUrl}/${id}`, evt);
  }

  // Supprimer un événement
  deleteEvts(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/${id}`);
  }

}
