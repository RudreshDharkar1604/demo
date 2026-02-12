import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { AbstractControl, FormControl,ValidationErrors, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

// function hasNumber(control:AbstractControl):ValidationErrors | null{
//   const value = control.value;
//   if(!value)    return null;
//   const hasNumber = /\d/.test(value)
//   return hasNumber ? null :{noNumber:true}
// }

function isValidRole(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (!value) return null;

  return value === 'admin' || value === 'user'
    ? null
    : { invalidValue: true };
}


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})



export class Login {
  loginForm = new FormGroup({
    email: new FormControl('',[Validators.required,Validators.email]),
    password: new FormControl('',[Validators.required,Validators.minLength(6),Validators.maxLength(15)]),
    role:new FormControl('',[Validators.required,isValidRole])
  })
  isPasswordVisible=signal(false)
  onSubmit() {
  if (this.loginForm.valid) {
    console.log(this.loginForm.value);
  } else {
    this.loginForm.markAllAsTouched();
  }
}

}
