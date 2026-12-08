import { Customer } from "../../../../../domain/entities/customer";
import { CustomerAddress } from "../../../../../domain/value-objects/customer-address";
import { CustomerCreatedAt } from "../../../../../domain/value-objects/customer-created-at";
import { CustomerDocument } from "../../../../../domain/value-objects/customer-document";
import { CustomerEmail } from "../../../../../domain/value-objects/customer-email";
import { CustomerId } from "../../../../../domain/value-objects/customer-id";
import { CustomerName } from "../../../../../domain/value-objects/customer-name";
import { CustomerPhone } from "../../../../../domain/value-objects/customer-phone";

export class CustomerMapper {

    static toDomain( data: { [key: string]: any } ): Customer {
        const { id, _id, name, document, email, phone, address, createdAt } = data;
        return new Customer(
            new CustomerId(String(id ?? _id)),
            new CustomerName(name),
            new CustomerDocument(document),
            new CustomerEmail(email),
            new CustomerPhone(phone),
            new CustomerAddress(address),
            new CustomerCreatedAt(createdAt),
        )
    }
}
