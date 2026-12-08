import { PaginationCommand } from "../../../../../common/domain/commands/pagination.command";
import { CreateSupplierCommand } from "../../commands/create-supplier.command";
import { UpdateSupplierCommand } from "../../commands/update-supplier.command";
import { Supplier } from "../../entities/supplier";
import { SupplierEmail } from "../../value-objects/supplier-email";
import { SupplierId } from "../../value-objects/supplier-id";
import { SupplierRif } from "../../value-objects/supplier-rif";

export abstract class SupplierRepositoryPort {

    abstract save( createSupplierCommand: CreateSupplierCommand ): Promise<Supplier>;
    abstract update( updateSupplierCommand: UpdateSupplierCommand ): Promise<Supplier | null>;
    abstract delete( supplierId: SupplierId ): Promise<void>;
    abstract findOneById( supplierId: SupplierId ): Promise<Supplier | null>;
    abstract findOneByEmail( supplierEmail: SupplierEmail ): Promise<Supplier | null>;
    abstract findOneByRif( supplierRif: SupplierRif ): Promise<Supplier | null>;
    abstract findAll( paginationCommand: PaginationCommand ): Promise<Supplier[]>;

}
