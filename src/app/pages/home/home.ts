import { Component, signal } from '@angular/core';
import { PlantAiService } from '../../services/plant-ai-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  constructor(public ai: PlantAiService){}

  msg = '';
  response =signal<string>('');
  getAi(){
    return this.ai.getMessage(this.msg).subscribe(
      (res) => this.response.set(res) 
    );
  }
}
