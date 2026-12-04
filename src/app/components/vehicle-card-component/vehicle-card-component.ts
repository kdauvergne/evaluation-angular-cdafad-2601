import { Component, input, output } from '@angular/core';
import { Parcel, Vehicle } from '../../models/logistics.model';

@Component({
  imports: [],
  selector: 'app-vehicle-card-component',
  styleUrl: './vehicle-card-component.css',
  templateUrl: './vehicle-card-component.html',
})
export class VehicleCardComponent {
  //* propriétés d'entrée (input)
  readonly vehicle = input.required<Vehicle>();
  readonly parcels = input.required<Parcel[]>();
  readonly currentLoad = input.required<number>();

  //* sortie d'évènement (output)
  readonly unassign = output<string>();
}
