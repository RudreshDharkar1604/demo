import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-get-set-input',
  imports: [FormsModule],
  templateUrl: './get-set-input.html',
  styleUrl: './get-set-input.css',
})
export class GetSetInput {
  email=''
  getEmail(event:Event){
    return this.email
  }
  name=''

setEmail(value: string) {
  this.email = value;
}

}
