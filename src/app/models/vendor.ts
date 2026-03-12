import { VendorMappedService } from "./vendor-mapped-service";

export class Vendor {
    _id!: string;
    shopName!: string;
    ownerName!: string;
    phoneNumber!: string;
    email!: string;
    address!: string;
    establishmentYear!: string;
    services!: Array<VendorMappedService>;
    discount!: Array<string>;
    zone!: string;
    images!: Array<string>;
    isPickupAvailable!: boolean;
}
