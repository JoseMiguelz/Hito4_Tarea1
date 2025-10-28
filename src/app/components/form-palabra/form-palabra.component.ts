import { Component } from '@angular/core';
import { PalabraService } from '../../services/palabra.service';

@Component({
  selector: 'app-form-palabra',
  templateUrl: './form-palabra.component.html',
  styleUrls: ['./form-palabra.component.css']
})
export class FormPalabraComponent {
  nuevaPalabra: string = '';

  constructor(private palabraService: PalabraService) {}

  agregar() {
    if (this.nuevaPalabra.trim() !== '') {
      this.palabraService.agregar(this.nuevaPalabra.trim());
      this.nuevaPalabra = '';
    }
  }
}
