import { Service, signal, computed } from '@angular/core';
import { Vehicle, Parcel } from '../models/logistics.model';

@Service()
export class FleetDispatchService {
  readonly vehicles = signal<Vehicle[]>([]);
  readonly parcels = signal<Parcel[]>([]);
  readonly errorMessage = signal<string | null>(null);

  // expose via computed le nombre de colis restant  et le poids total embarqué
  readonly parcelsLeft = computed(() => this.parcels().filter((p) => p.vehicleId === null).length);
  readonly totalWeight = computed(() =>
    this.parcels()
      .filter((parcel) => parcel.vehicleId !== null && parcel.weightKg > 0)
      .reduce((total, parcel) => total + parcel.weightKg, 0),
  );

  loadVehicles(vehicles: Vehicle[]): void {
    this.vehicles.set(vehicles);
  }

  // normalise les colis au chargement
  loadParcels(parcels: Parcel[]): void {
    this.parcels.set(
      parcels.map((parcel) => (parcel.weightKg > 0 ? parcel : { ...parcel, weightKg: 1 })),
    );
  }

  // applique la règle d'affectation
  assignParcel(parcel: Parcel, vehicle: Vehicle): void {
    const load = this.parcels()
      .filter((p) => p.vehicleId === vehicle.id)
      .reduce((total, p) => total + p.weightKg, 0);

    if (load + parcel.weightKg > vehicle.maxPayloadKg) {
      this.errorMessage.set(
        `${vehicle.name} dépasserait sa charge max de ${vehicle.maxPayloadKg} kg.`,
      );
      return;
    }

    this.parcels.update((list) =>
      list.map((p) => (p.id === parcel.id ? { ...p, vehicleId: vehicle.id } : p)),
    );
    this.errorMessage.set(null);
  }

  // retire un colis de son véhicule (vehicleId remis à null)
  unassignParcel(parcelId: string): void {
    this.parcels.update((list) =>
      list.map((p) => (p.id === parcelId ? { ...p, vehicleId: null } : p)),
    );
  }
}
