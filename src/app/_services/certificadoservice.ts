import { Injectable } from '@angular/core';
import { CertificadO } from '../interfaces/certificado';

@Injectable({
  providedIn: 'root'
})
export class CertificadoService {

  certificados: CertificadO[] = []
  
  addCertificado(certificado: CertificadO){
    this.certificados.unshift({ ...certificado})
    localStorage.setItem('certificados', JSON.stringify(this.certificados))

  }
}
