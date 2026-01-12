import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Member } from 'src/Models/Member';

@Injectable({
  providedIn: 'root'
})
export class MemberServiceService {

  private baseUrl = 'http://localhost:9000/MEMBRE-SERVICE-2/membres';

  constructor(private httpClient: HttpClient) { }

  // Récupérer tous les membres
  GetAllMembers(): Observable<Member[]> {
    return this.httpClient.get<Member[]>(this.baseUrl);
  }

  // Ajouter un membre
  addMember(m: Member): Observable<void> {
    // Choisir la route selon le type
    if (m.type === 'etd') {
      return this.httpClient.post<void>(`${this.baseUrl}/etudiant`, m);
    } else if (m.type === 'ens') {
      return this.httpClient.post<void>(`${this.baseUrl}/enseignant`, m);
    } else {
      throw new Error('Type de membre inconnu');
    }
  }

  // Supprimer un membre
  deleteMember(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/${id}`);
  }

  // Récupérer un membre par id
  getMemberById(id: number): Observable<Member> {
    return this.httpClient.get<Member>(`${this.baseUrl}/${id}`);
  }

  // Modifier un membre
  editMember(id: number, member: Member): Observable<void> {
    // Choisir la route PUT selon le type
    if (member.type === 'etd') {
      return this.httpClient.put<void>(`${this.baseUrl}/etudiant/${id}`, member);
    } else if (member.type === 'ens') {
      return this.httpClient.put<void>(`${this.baseUrl}/enseignant/${id}`, member);
    } else {
      throw new Error('Type de membre inconnu');
    }
  }
}

