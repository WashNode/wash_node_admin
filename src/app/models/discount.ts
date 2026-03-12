export class Discount {
    _id!: string;
    name!: string;
    description!: string;
    percentage!: number;
    isActive: boolean = false;
    createdAt!: Date;
    updatedAt!: Date;
}
