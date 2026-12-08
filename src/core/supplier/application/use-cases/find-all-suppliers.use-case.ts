import { PaginationRequest } from "../../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";
import { PaginationLimit } from "../../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../../common/domain/value-objects/pagination-page";
import { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import { SupplierResponse } from "../dtos/responses/supplier.response";

interface UseCase {
    execute( paginationRequest: PaginationRequest ): Promise<SupplierResponse[]>
}

export class FindAllSuppliersUseCase implements UseCase {

    constructor(
        private readonly supplierRepositoryPort: SupplierRepositoryPort,
    ){}

    async execute(paginationRequest: PaginationRequest): Promise<SupplierResponse[]> {
        const { page = 1, limit = 10 } = paginationRequest;

        const command = new PaginationCommand(
            new PaginationPage(page),
            new PaginationLimit(limit),
        );

        const suppliers = await this.supplierRepositoryPort.findAll(command);

        return suppliers.map((supplier) => supplier.mapToPrimitive());
    }
}
