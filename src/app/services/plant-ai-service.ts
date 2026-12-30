import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlantAiService {
    constructor(public hc: HttpClient){}

    getMessage(m:string){
        return this.hc.get(`http://localhost:8085/plantAi/ask`,
            {
                params: {
                    message : m
                },
                responseType: 'text'
            }

        );
    }
}
