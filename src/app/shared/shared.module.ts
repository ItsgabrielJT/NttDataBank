import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

// Componentes reutilizables
import { ConfirmationModalComponent } from './components/confirmation-modal/confirmation-modal.component';
import { ButtonComponent } from './components/button/button.component';
import { InputComponent } from './components/input/input.component';
import { SelectComponent } from './components/select/select.component';
import { DatePickerComponent } from './components/date-picker/date-picker.component';
import { AlertComponent } from './components/alert/alert.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    // Componentes standalone
    ConfirmationModalComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DatePickerComponent,
    AlertComponent,
  ],
  exports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    // Componentes reutilizables
    ConfirmationModalComponent,
    ButtonComponent,
    InputComponent,
    SelectComponent,
    DatePickerComponent,
    AlertComponent,
  ],
})
export class SharedModule {}
