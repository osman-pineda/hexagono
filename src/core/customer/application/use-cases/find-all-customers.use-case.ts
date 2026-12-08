import { PaginationRequest } from "../../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";
import { PaginationLimit } from "../../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../../common/domain/value-objects/pagination-page";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository.port";
import { CustomerResponse } from "../dtos/responses/customer.response";

interface UseCase {
    execute( paginationRequest: PaginationRequest ): Promise<CustomerResponse[]>
}

export class FindAllCustomersUseCase implements UseCase {

    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort,
    ){}

    async execute(paginationRequest: PaginationRequest): Promise<CustomerResponse[]> {
        const { page = 1, limit = 10 } = paginationRequest;

        const command = new PaginationCommand(
            new PaginationPage(page),
            new PaginationLimit(limit),
        );

        const customers = await this.customerRepositoryPort.findAll(command);

        return customers.map((customer) => customer.mapToPrimitive());
    }
}
