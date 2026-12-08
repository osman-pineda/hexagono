import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository.port";
import { CustomerId } from "../../domain/value-objects/customer-id";
import { CustomerResponse } from "../dtos/responses/customer.response";

interface UseCase {
    execute( customerId: string ): Promise<CustomerResponse>
}

export class FindOneCustomerByIdUseCase implements UseCase {

    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort,
    ){}

    async execute(customerId: string): Promise<CustomerResponse> {
        const customer = await this.customerRepositoryPort.findOneById( new CustomerId(customerId) );

        if( !customer ) throw ManagerError.notFound("Cliente no existe");

        return customer.mapToPrimitive();
    }
}
