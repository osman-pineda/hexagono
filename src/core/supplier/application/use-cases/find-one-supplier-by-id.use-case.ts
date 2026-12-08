import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import { SupplierId } from "../../domain/value-objects/supplier-id";
import { SupplierResponse } from "../dtos/responses/supplier.response";

interface UseCase {
    execute( supplierId: string ): Promise<SupplierResponse>
}

export class FindOneSupplierByIdUseCase implements UseCase {

    constructor(
        private readonly supplierRepositoryPort: SupplierRepositoryPort,
    ){}

    async execute(supplierId: string): Promise<SupplierResponse> {
        const supplier = await this.supplierRepositoryPort.findOneById( new SupplierId(supplierId) );

        if( !supplier ) throw ManagerError.notFound("Proveedor no existe");

        return supplier.mapToPrimitive();
    }
}
