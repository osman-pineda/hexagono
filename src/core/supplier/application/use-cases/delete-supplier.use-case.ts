import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import { SupplierId } from "../../domain/value-objects/supplier-id";

interface UseCase {
    execute( supplierId: string ): Promise<void>
}

export class DeleteSupplierUseCase implements UseCase {

    constructor(
        private readonly supplierRepositoryPort: SupplierRepositoryPort,
    ){}

    async execute(supplierId: string): Promise<void> {
        const id = new SupplierId(supplierId);

        const supplier = await this.supplierRepositoryPort.findOneById(id);
        if( !supplier ) throw ManagerError.notFound("Proveedor no existe");

        return this.supplierRepositoryPort.delete(id);
    }
}
