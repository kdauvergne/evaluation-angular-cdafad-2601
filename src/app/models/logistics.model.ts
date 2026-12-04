export interface Vehicle {
  id: string;
  name: string;
  maxPayloadKg: number;
}

export interface Parcel {
  id: string;
  recipient: string;
  weightKg: number;
  vehicleId: string | null;
}
