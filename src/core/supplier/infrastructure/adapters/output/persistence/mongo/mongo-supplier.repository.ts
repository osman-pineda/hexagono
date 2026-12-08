import { isValidObjectId } from "mongoose";
import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { CreateSupplierCommand } from "../../../../../domain/commands/create-supplier.command";
import { UpdateSupplierCommand } from "../../../../../domain/commands/update-supplier.command";
import { Supplier } from "../../../../../domain/entities/supplier";
import { SupplierRepositoryPort } from "../../../../../domain/ports/output/supplier-repository.port";
import { SupplierEmail } from "../../../../../domain/value-objects/supplier-email";
import { SupplierId } from "../../../../../domain/value-objects/supplier-id";
import { SupplierRif } from "../../../../../domain/value-objects/supplier-rif";
import { SupplierModel } from "./models/supplier.model";
import { SupplierMapper } from "./supplier.mapper";

export class MongoSupplierRepository implements SupplierRepositoryPort {

    async save(createSupplierCommand: CreateSupplierCommand): Promise<Supplier> {
        const { name, rif, contactName, email, phone, address } = createSupplierCommand;

        const supplier = await SupplierModel.create({
            name: name.value,
            rif: rif.value,
            contactName: contactName.value,
            email: email.value,
            phone: phone.value,
            address: address.value,
        });

        return SupplierMapper.toDomain(supplier);
    }

    async update(updateSupplierCommand: UpdateSupplierCommand): Promise<Supplier | null> {
        const { id, name, rif, contactName, email, phone, address } = updateSupplierCommand;
        if( !isValidObjectId(id.value) ) return null;

        const supplier = await SupplierModel.findByIdAndUpdate(
            id.value,
            {
                name: name.value,
                rif: rif.value,
                contactName: contactName.value,
                email: email.value,
                phone: phone.value,
                address: address.value,
            },
            { returnDocument: "after" },
        );

        if( !supplier ) return null;

        return SupplierMapper.toDomain(supplier);
    }

    async delete(supplierId: SupplierId): Promise<void> {
        if( !isValidObjectId(supplierId.value) ) return;

        await SupplierModel.findByIdAndDelete(supplierId.value);
    }

    async findOneById(supplierId: SupplierId): Promise<Supplier | null> {
        if( !isValidObjectId(supplierId.value) ) return null;

        const supplier = await SupplierModel.findById(supplierId.value);
        if( !supplier ) return null;

        return SupplierMapper.toDomain(supplier);
    }

    async findOneByEmail(supplierEmail: SupplierEmail): Promise<Supplier | null> {
        const supplier = await SupplierModel.findOne({ email: supplierEmail.value });
        if( !supplier ) return null;

        return SupplierMapper.toDomain(supplier);
    }

    async findOneByRif(supplierRif: SupplierRif): Promise<Supplier | null> {
        const supplier = await SupplierModel.findOne({ rif: supplierRif.value });
        if( !supplier ) return null;

        return SupplierMapper.toDomain(supplier);
    }

    async findAll(paginationCommand: PaginationCommand): Promise<Supplier[]> {
        const { page, limit } = paginationCommand;

        const suppliers = await SupplierModel.find()
            .sort({ createdAt: -1 })
            .skip( (page.value - 1) * limit.value )
            .limit( limit.value );

        return suppliers.map((supplier) => SupplierMapper.toDomain(supplier));
    }
}
