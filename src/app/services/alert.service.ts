import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({ providedIn: 'root' })
export class AlertService {

  success(message: string) {
    Swal.fire({
      icon: 'success',
      title: 'Sucesso!',
      text: message,
      timer: 2000,
      showConfirmButton: false
    });
  }

  error(message: string) {
    Swal.fire({
      icon: 'error',
      title: 'Erro!',
      text: message
    });
  }

  info(message: string) {
    Swal.fire({
      icon: 'info',
      title: 'Informação',
      text: message
    });
  }

  confirm(message: string): Promise<boolean> {
    return Swal.fire({
      icon: 'warning',
      title: 'Tem certeza?',
      text: message,
      showCancelButton: true,
      confirmButtonText: 'Sim',
      cancelButtonText: 'Cancelar'
    }).then(r => r.isConfirmed);
  }
}
