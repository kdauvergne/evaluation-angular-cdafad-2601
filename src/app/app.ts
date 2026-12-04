import { Component, computed, inject, OnInit } from '@angular/core';
import { VehicleCardComponent } from './components/vehicle-card-component/vehicle-card-component';
import { MOCK_PARCELS, MOCK_VEHICLES } from './data/mock-logistics';
import { Parcel, Vehicle } from './models/logistics.model';
import { FleetDispatchService } from './services/fleet-dispatch.service';

@Component({
  imports: [VehicleCardComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly dispatch = inject(FleetDispatchService);

  protected readonly vehicles = this.dispatch.vehicles;
  protected readonly errorMessage = this.dispatch.errorMessage;
  protected readonly totalWeight = this.dispatch.totalWeight;

  // Un colis est "non affecté" si son vehicleId ne correspond à aucun véhicule connu
  protected readonly unassignedParcels = computed(() => {
    const ids = new Set(this.vehicles().map((v) => v.id));
    return this.dispatch.parcels().filter((p) => p.vehicleId === null || !ids.has(p.vehicleId));
  });

  ngOnInit(): void {
    this.dispatch.loadVehicles(MOCK_VEHICLES);
    this.dispatch.loadParcels(MOCK_PARCELS);
  }

  protected assign(parcel: Parcel, vehicle: Vehicle): void {
    this.dispatch.assignParcel(parcel, vehicle);
  }

  // colis embarqués dans un véhicule donné
  protected parcelsOf(vehicle: Vehicle): Parcel[] {
    return this.dispatch.parcels().filter((p) => p.vehicleId === vehicle.id);
  }

  // charge actuelle d'un véhicule = somme des poids de ses colis
  protected loadOf(vehicle: Vehicle): number {
    return this.parcelsOf(vehicle).reduce((total, p) => total + p.weightKg, 0);
  }

  // méthode exécutée quand la carte émet l'évènement unassign
  protected handleUnassign(parcelId: string): void {
    this.dispatch.unassignParcel(parcelId);
  }
}
