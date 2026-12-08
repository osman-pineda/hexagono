import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { UpdateCustomerCommand } from "../../domain/commands/update-customer.command";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository.port";
import { CustomerAddress } from "../../domain/value-objects/customer-address";
import { CustomerDocument } from "../../domain/value-objects/customer-document";
import { CustomerEmail } from "../../domain/value-objects/customer-email";
import { CustomerId } from "../../domain/value-objects/customer-id";
import { CustomerName } from "../../domain/value-objects/customer-name";
import { CustomerPhone } from "../../domain/value-objects/customer-phone";
import { UpdateCustomerRequest } from "../dtos/requests/update-customer.request";
import { CustomerResponse } from "../dtos/responses/customer.response";

interface UseCase {
    execute( updateCustomerRequest: UpdateCustomerRequest ): Promise<CustomerResponse>
}

export class UpdateCustomerUseCase implements UseCase {

    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort,
    ){}

    async execute(updateCustomerRequest: UpdateCustomerRequest): Promise<CustomerResponse> {
        const { id, name, document, email, phone, address } = updateCustomerRequest;

        const command = new UpdateCustomerCommand(
            new CustomerId(id),
            new CustomerName(name),
            new CustomerDocument(document),
            new CustomerEmail(email),
            new CustomerPhone(phone),
            new CustomerAddress(address),
        );

        const customerExists = await this.customerRepositoryPort.findOneById(command.id);
        if( !customerExists ) throw ManagerError.notFound("Cliente no existe");

        const customerByEmail = await this.customerRepositoryPort.findOneByEmail(command.email);
        if( customerByEmail && customerByEmail.id.value !== command.id.value ) throw ManagerError.conflict("Ya existe un cliente con ese email");

        const customerByDocument = await this.customerRepositoryPort.findOneByDocument(command.document);
        if( customerByDocument && customerByDocument.id.value !== command.id.value ) throw ManagerError.conflict("Ya existe un cliente con ese documento");

        const customer = await this.customerRepositoryPort.update(command);
        if( !customer ) throw ManagerError.notFound("Cliente no existe");

        return customer.mapToPrimitive();
    }
}
