import { randomUUID } from "node:crypto";
import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { CreateCustomerCommand } from "../../../../../domain/commands/create-customer.command";
import { UpdateCustomerCommand } from "../../../../../domain/commands/update-customer.command";
import { Customer } from "../../../../../domain/entities/customer";
import { CustomerRepositoryPort } from "../../../../../domain/ports/output/customer-repository.port";
import { CustomerCreatedAt } from "../../../../../domain/value-objects/customer-created-at";
import { CustomerDocument } from "../../../../../domain/value-objects/customer-document";
import { CustomerEmail } from "../../../../../domain/value-objects/customer-email";
import { CustomerId } from "../../../../../domain/value-objects/customer-id";

export class InMemoryCustomerRepository implements CustomerRepositoryPort {

    private customers: Customer[] = [];

    async save(createCustomerCommand: CreateCustomerCommand): Promise<Customer> {
        const { name, document, email, phone, address } = createCustomerCommand;

        const customer = new Customer(
            new CustomerId(randomUUID()),
            name,
            document,
            email,
            phone,
            address,
            new CustomerCreatedAt(new Date()),
        );

        this.customers.push(customer);
        return customer;
    }

    async update(updateCustomerCommand: UpdateCustomerCommand): Promise<Customer | null> {
        const { id, name, document, email, phone, address } = updateCustomerCommand;

        const customer = this.customers.find((c) => c.id.value === id.value);
        if( !customer ) return null;

        customer.name = name;
        customer.document = document;
        customer.email = email;
        customer.phone = phone;
        customer.address = address;

        return customer;
    }

    async delete(customerId: CustomerId): Promise<void> {
        this.customers = this.customers.filter((c) => c.id.value !== customerId.value);
    }

    async findOneById(customerId: CustomerId): Promise<Customer | null> {
        return this.customers.find((c) => c.id.value === customerId.value) ?? null;
    }

    async findOneByEmail(customerEmail: CustomerEmail): Promise<Customer | null> {
        return this.customers.find((c) => c.email.value === customerEmail.value) ?? null;
    }

    async findOneByDocument(customerDocument: CustomerDocument): Promise<Customer | null> {
        return this.customers.find((c) => c.document.value === customerDocument.value) ?? null;
    }

    async findAll(paginationCommand: PaginationCommand): Promise<Customer[]> {
        const { page, limit } = paginationCommand;
        const start = (page.value - 1) * limit.value;

        return this.customers.slice(start, start + limit.value);
    }
}
