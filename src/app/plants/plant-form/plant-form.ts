import { Component } from '@angular/core';
import { PlantService } from '../../services/plant-service';
import { FormsModule, NgForm } from '@angular/forms';


@Component({
  imports: [FormsModule],
  selector: 'app-plant-form',
  styleUrl: './plant-form.css',
  templateUrl: './plant-form.html',
})
export class PlantForm {

  constructor(public ps: PlantService) { }

  addPlant(form: NgForm) {

    if (form.valid) {
      const plant =
      {
        ...form.value
      };

      this.ps.addPlantData(plant).subscribe({

        next: (res) => {

          console.log("Plant added successfully");
          alert("Successfully added plant Details ")

          form.reset();

        },

        error: (err) => {
          console.log("something went wrong...please try again")
          console.log(err);
        }

      });

    } else {
      alert('Please fill all required fields');
    }

  }

}
