import { PaginationCommand } from "../../../../../common/domain/commands/pagination.command";
import { CreateCustomerCommand } from "../../commands/create-customer.command";
import { UpdateCustomerCommand } from "../../commands/update-customer.command";
import { Customer } from "../../entities/customer";
import { CustomerDocument } from "../../value-objects/customer-document";
import { CustomerEmail } from "../../value-objects/customer-email";
import { CustomerId } from "../../value-objects/customer-id";

export abstract class CustomerRepositoryPort {

    abstract save( createCustomerCommand: CreateCustomerCommand ): Promise<Customer>;
    abstract update( updateCustomerCommand: UpdateCustomerCommand ): Promise<Customer | null>;
    abstract delete( customerId: CustomerId ): Promise<void>;
    abstract findOneById( customerId: CustomerId ): Promise<Customer | null>;
    abstract findOneByEmail( customerEmail: CustomerEmail ): Promise<Customer | null>;
    abstract findOneByDocument( customerDocument: CustomerDocument ): Promise<Customer | null>;
    abstract findAll( paginationCommand: PaginationCommand ): Promise<Customer[]>;

}
