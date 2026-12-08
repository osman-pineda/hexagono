import { CustomerAddress } from "../value-objects/customer-address";
import { CustomerDocument } from "../value-objects/customer-document";
import { CustomerEmail } from "../value-objects/customer-email";
import { CustomerId } from "../value-objects/customer-id";
import { CustomerName } from "../value-objects/customer-name";
import { CustomerPhone } from "../value-objects/customer-phone";

export class UpdateCustomerCommand {

    constructor(
        public id: CustomerId,
        public name: CustomerName,
        public document: CustomerDocument,
        public email: CustomerEmail,
        public phone: CustomerPhone,
        public address: CustomerAddress,
    ){}
}
