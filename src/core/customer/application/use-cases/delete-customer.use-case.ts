import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository.port";
import { CustomerId } from "../../domain/value-objects/customer-id";

interface UseCase {
    execute( customerId: string ): Promise<void>
}

export class DeleteCustomerUseCase implements UseCase {

    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort,
    ){}

    async execute(customerId: string): Promise<void> {
        const id = new CustomerId(customerId);

        const customer = await this.customerRepositoryPort.findOneById(id);
        if( !customer ) throw ManagerError.notFound("Cliente no existe");

        return this.customerRepositoryPort.delete(id);
    }
}
