import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { ListaPalabrasComponent } from './components/lista-palabras/lista-palabras.component';
import { FormPalabraComponent } from './components/form-palabra/form-palabra.component';

@NgModule({
  declarations: [
    AppComponent,
    ListaPalabrasComponent,
    FormPalabraComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
