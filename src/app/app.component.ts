import { Component } from '@angular/core';
import { FormPalabraComponent } from './components/form-palabra/form-palabra.component';
import { ListaPalabrasComponent } from './components/lista-palabras/lista-palabras.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormPalabraComponent, ListaPalabrasComponent],
  template: `
    <div style="text-align:center">
      <h1>CRUD de Palabras - Angular 19</h1>
      <app-form-palabra></app-form-palabra>
      <hr />
      <app-lista-palabras></app-lista-palabras>
    </div>
  `
})
export class AppComponent {}
