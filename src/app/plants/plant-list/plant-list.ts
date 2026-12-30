import { Component, signal } from '@angular/core';
import { PlantService } from '../../services/plant-service';
import { NgForOf } from '@angular/common';


@Component({
  imports: [NgForOf],
  selector: 'app-plant-list',
  styleUrl: './plant-list.css',
  templateUrl: './plant-list.html',
})
export class PlantList {

  
  plants = signal<any []> ([]);
  
  constructor(public p : PlantService){
     console.log("plant is worked");
    this.p.getPlantAllData().subscribe( (res:any) => this.plants.set(res));
    
  }
}
