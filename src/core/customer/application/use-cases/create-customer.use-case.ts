import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { CreateCustomerCommand } from "../../domain/commands/create-customer.command";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository.port";
import { CustomerAddress } from "../../domain/value-objects/customer-address";
import { CustomerDocument } from "../../domain/value-objects/customer-document";
import { CustomerEmail } from "../../domain/value-objects/customer-email";
import { CustomerName } from "../../domain/value-objects/customer-name";
import { CustomerPhone } from "../../domain/value-objects/customer-phone";
import { CreateCustomerRequest } from "../dtos/requests/create-customer.request";
import { CustomerResponse } from "../dtos/responses/customer.response";

interface UseCase {
    execute( createCustomerRequest: CreateCustomerRequest ): Promise<CustomerResponse>
}

export class CreateCustomerUseCase implements UseCase {

    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort,
    ){}

    async execute(createCustomerRequest: CreateCustomerRequest): Promise<CustomerResponse> {
        const { name, document, email, phone, address } = createCustomerRequest;

        const command = new CreateCustomerCommand(
            new CustomerName(name),
            new CustomerDocument(document),
            new CustomerEmail(email),
            new CustomerPhone(phone),
            new CustomerAddress(address),
        );

        const customerByEmail = await this.customerRepositoryPort.findOneByEmail(command.email);
        if( customerByEmail ) throw ManagerError.conflict("Ya existe un cliente con ese email");

        const customerByDocument = await this.customerRepositoryPort.findOneByDocument(command.document);
        if( customerByDocument ) throw ManagerError.conflict("Ya existe un cliente con ese documento");

        const customer = await this.customerRepositoryPort.save(command);

        return customer.mapToPrimitive();
    }
}
