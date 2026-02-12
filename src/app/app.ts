import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GetSetInput } from './components/get-set-input/get-set-input';
import { ControlFlow } from './components/control-flow/control-flow';
import { ComputedSignal } from './components/computed-signal/computed-signal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  handleEvent(event:Event){
    console.log("value is ",(event.target as HTMLInputElement).value);
  }
}
