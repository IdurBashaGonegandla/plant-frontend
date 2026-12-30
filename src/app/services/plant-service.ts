import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlantService {
    constructor(public hc: HttpClient){ }

    getPlantAllData(){
       return this.hc.get(`http://localhost:8085/plant`);
    }

    addPlantData(plant:any){
       return this.hc.post(`http://localhost:8085/plant`,plant);
    }
}
