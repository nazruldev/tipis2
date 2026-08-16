export interface SavedAddress {
  id: number;
  label: string;
  recipientName: string;
  phone: string;
  address: string;
  destinationId: number;
  destinationLabel: string;
  city: string;
  provinceName: string;
  districtName: string;
  subdistrictName: string;
  zipCode: string;
  isDefault: boolean;
}
