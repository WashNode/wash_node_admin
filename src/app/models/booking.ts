import { CarInfo } from "./carInfo";
import { Service } from "./service-category";
import { Customer } from "./Customer";
import { Vendor } from "./vendor";

export class Booking {
    _id!: string;
    requestStatus!: string;
    date!: string;
    timeslot!: string;
    requestBy!: Customer;
    requestTo!: Vendor;
    service!: Array<Service>;
    name!: string;
    phoneNumber!: string;
    email!: string;
    carInfo!: CarInfo;
    createdAt!: string;
    updatedAt!: string;
    referenceId!: string;
    servicedBy!: string;
}
