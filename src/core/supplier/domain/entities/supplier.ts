import { SupplierAddress } from "../value-objects/supplier-address";
import { SupplierContactName } from "../value-objects/supplier-contact-name";
import { SupplierCreatedAt } from "../value-objects/supplier-created-at";
import { SupplierEmail } from "../value-objects/supplier-email";
import { SupplierId } from "../value-objects/supplier-id";
import { SupplierName } from "../value-objects/supplier-name";
import { SupplierPhone } from "../value-objects/supplier-phone";
import { SupplierRif } from "../value-objects/supplier-rif";

export class Supplier {

    constructor(
        public id: SupplierId,
        public name: SupplierName,
        public rif: SupplierRif,
        public contactName: SupplierContactName,
        public email: SupplierEmail,
        public phone: SupplierPhone,
        public address: SupplierAddress,
        public createdAt: SupplierCreatedAt,
    ) { }

    public mapToPrimitive() {
        return {
            id: this.id.value,
            name: this.name.value,
            rif: this.rif.value,
            contactName: this.contactName.value,
            email: this.email.value,
            phone: this.phone.value,
            address: this.address.value,
            createdAt: this.createdAt.value,
        }
    }
}
