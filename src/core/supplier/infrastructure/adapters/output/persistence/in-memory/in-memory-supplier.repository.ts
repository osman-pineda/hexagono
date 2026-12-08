import { randomUUID } from "node:crypto";
import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { CreateSupplierCommand } from "../../../../../domain/commands/create-supplier.command";
import { UpdateSupplierCommand } from "../../../../../domain/commands/update-supplier.command";
import { Supplier } from "../../../../../domain/entities/supplier";
import { SupplierRepositoryPort } from "../../../../../domain/ports/output/supplier-repository.port";
import { SupplierCreatedAt } from "../../../../../domain/value-objects/supplier-created-at";
import { SupplierEmail } from "../../../../../domain/value-objects/supplier-email";
import { SupplierId } from "../../../../../domain/value-objects/supplier-id";
import { SupplierRif } from "../../../../../domain/value-objects/supplier-rif";

export class InMemorySupplierRepository implements SupplierRepositoryPort {

    private suppliers: Supplier[] = [];

    async save(createSupplierCommand: CreateSupplierCommand): Promise<Supplier> {
        const { name, rif, contactName, email, phone, address } = createSupplierCommand;

        const supplier = new Supplier(
            new SupplierId(randomUUID()),
            name,
            rif,
            contactName,
            email,
            phone,
            address,
            new SupplierCreatedAt(new Date()),
        );

        this.suppliers.push(supplier);
        return supplier;
    }

    async update(updateSupplierCommand: UpdateSupplierCommand): Promise<Supplier | null> {
        const { id, name, rif, contactName, email, phone, address } = updateSupplierCommand;

        const supplier = this.suppliers.find((s) => s.id.value === id.value);
        if( !supplier ) return null;

        supplier.name = name;
        supplier.rif = rif;
        supplier.contactName = contactName;
        supplier.email = email;
        supplier.phone = phone;
        supplier.address = address;

        return supplier;
    }

    async delete(supplierId: SupplierId): Promise<void> {
        this.suppliers = this.suppliers.filter((s) => s.id.value !== supplierId.value);
    }

    async findOneById(supplierId: SupplierId): Promise<Supplier | null> {
        return this.suppliers.find((s) => s.id.value === supplierId.value) ?? null;
    }

    async findOneByEmail(supplierEmail: SupplierEmail): Promise<Supplier | null> {
        return this.suppliers.find((s) => s.email.value === supplierEmail.value) ?? null;
    }

    async findOneByRif(supplierRif: SupplierRif): Promise<Supplier | null> {
        return this.suppliers.find((s) => s.rif.value === supplierRif.value) ?? null;
    }

    async findAll(paginationCommand: PaginationCommand): Promise<Supplier[]> {
        const { page, limit } = paginationCommand;
        const start = (page.value - 1) * limit.value;

        return this.suppliers.slice(start, start + limit.value);
    }
}
