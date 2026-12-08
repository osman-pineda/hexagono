import { CustomerAddress } from "../value-objects/customer-address";
import { CustomerCreatedAt } from "../value-objects/customer-created-at";
import { CustomerDocument } from "../value-objects/customer-document";
import { CustomerEmail } from "../value-objects/customer-email";
import { CustomerId } from "../value-objects/customer-id";
import { CustomerName } from "../value-objects/customer-name";
import { CustomerPhone } from "../value-objects/customer-phone";

export class Customer {

    constructor(
        public id: CustomerId,
        public name: CustomerName,
        public document: CustomerDocument,
        public email: CustomerEmail,
        public phone: CustomerPhone,
        public address: CustomerAddress,
        public createdAt: CustomerCreatedAt,
    ) { }

    public mapToPrimitive() {
        return {
            id: this.id.value,
            name: this.name.value,
            document: this.document.value,
            email: this.email.value,
            phone: this.phone.value,
            address: this.address.value,
            createdAt: this.createdAt.value,
        }
    }
}
