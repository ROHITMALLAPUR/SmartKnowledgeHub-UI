
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DocumentResponse } from './document.model';

@Injectable({
  providedIn: 'root'
})
export class DocumentService {

  private apiUrl = 'https://localhost:7230/api/Document';

  constructor(private http: HttpClient) {
  }

  getDocuments(): Observable<DocumentResponse[]> {
    return this.http.get<DocumentResponse[]>(this.apiUrl);
  }

  uploadDocument(formData: FormData): Observable<DocumentResponse> {
    return this.http.post<DocumentResponse>(this.apiUrl, formData);
  }

  getDocumentById(id: number): Observable<DocumentResponse> {
    return this.http.get<DocumentResponse>(`${this.apiUrl}/${id}`);
  }


  updateDocument(id: number, data: { title: string }) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  deleteDocument(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getDocumentFile(id: number): Observable<Blob> {
    return this.http.get(
      `${this.apiUrl}/${id}/file`,
      {
        responseType: 'blob'
      }
    );
  }

  downloadDocument(id: number): Observable<Blob> {
    return this.http.get(
      `${this.apiUrl}/${id}/file`,
      {
        responseType: 'blob'
      }
    );
  }


  generateSummary(id: number): Observable<DocumentResponse> {
    return this.http.post<DocumentResponse>(
      `${this.apiUrl}/${id}/summary`,
      {}
    );
  }

}
