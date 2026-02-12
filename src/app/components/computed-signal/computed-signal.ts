import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-computed-signal',
  imports: [],
  templateUrl: './computed-signal.html',
  styleUrl: './computed-signal.css',
})
export class ComputedSignal {
    x=100
    y=200
    z = this.x + this.y
    a=signal(100)
    b = signal(200)
    c = computed(()=>this.a() + this.b())
    // this is are such components whose values cannot be changed they acts as constant and only changes when pre defined changes
    // but if they are dependant on other signals then their values can be changed 
    showValue(){
      // after changing this val the value of z remains same even though val of x is changed
      console.log(this.z);
      this.x += 100
      this.y += 100
      console.log(this.z , "after updated");
      
    }
    updateXY(){
      this.x += 100
      this.y += 100
    }
    showValue1(){
      console.log(this.c);
    }
    updateAB(){
      this.a.set(this.a() + 100) 
      this.b.set(this.b()+100)
    }
}
