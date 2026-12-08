import { SupplierAddress } from "../value-objects/supplier-address";
import { SupplierContactName } from "../value-objects/supplier-contact-name";
import { SupplierEmail } from "../value-objects/supplier-email";
import { SupplierId } from "../value-objects/supplier-id";
import { SupplierName } from "../value-objects/supplier-name";
import { SupplierPhone } from "../value-objects/supplier-phone";
import { SupplierRif } from "../value-objects/supplier-rif";

export class UpdateSupplierCommand {

    constructor(
        public id: SupplierId,
        public name: SupplierName,
        public rif: SupplierRif,
        public contactName: SupplierContactName,
        public email: SupplierEmail,
        public phone: SupplierPhone,
        public address: SupplierAddress,
    ){}
}
