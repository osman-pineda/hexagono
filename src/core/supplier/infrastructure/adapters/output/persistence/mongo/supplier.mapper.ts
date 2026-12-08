import { Supplier } from "../../../../../domain/entities/supplier";
import { SupplierAddress } from "../../../../../domain/value-objects/supplier-address";
import { SupplierContactName } from "../../../../../domain/value-objects/supplier-contact-name";
import { SupplierCreatedAt } from "../../../../../domain/value-objects/supplier-created-at";
import { SupplierEmail } from "../../../../../domain/value-objects/supplier-email";
import { SupplierId } from "../../../../../domain/value-objects/supplier-id";
import { SupplierName } from "../../../../../domain/value-objects/supplier-name";
import { SupplierPhone } from "../../../../../domain/value-objects/supplier-phone";
import { SupplierRif } from "../../../../../domain/value-objects/supplier-rif";

export class SupplierMapper {

    static toDomain( data: { [key: string]: any } ): Supplier {
        const { id, _id, name, rif, contactName, email, phone, address, createdAt } = data;
        return new Supplier(
            new SupplierId(String(id ?? _id)),
            new SupplierName(name),
            new SupplierRif(rif),
            new SupplierContactName(contactName),
            new SupplierEmail(email),
            new SupplierPhone(phone),
            new SupplierAddress(address),
            new SupplierCreatedAt(createdAt),
        )
    }
}
