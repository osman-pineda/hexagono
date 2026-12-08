import { isValidObjectId } from "mongoose";
import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { CreateCustomerCommand } from "../../../../../domain/commands/create-customer.command";
import { UpdateCustomerCommand } from "../../../../../domain/commands/update-customer.command";
import { Customer } from "../../../../../domain/entities/customer";
import { CustomerRepositoryPort } from "../../../../../domain/ports/output/customer-repository.port";
import { CustomerDocument } from "../../../../../domain/value-objects/customer-document";
import { CustomerEmail } from "../../../../../domain/value-objects/customer-email";
import { CustomerId } from "../../../../../domain/value-objects/customer-id";
import { CustomerMapper } from "./customer.mapper";
import { CustomerModel } from "./models/customer.model";

export class MongoCustomerRepository implements CustomerRepositoryPort {

    async save(createCustomerCommand: CreateCustomerCommand): Promise<Customer> {
        const { name, document, email, phone, address } = createCustomerCommand;

        const customer = await CustomerModel.create({
            name: name.value,
            document: document.value,
            email: email.value,
            phone: phone.value,
            address: address.value,
        });

        return CustomerMapper.toDomain(customer);
    }

    async update(updateCustomerCommand: UpdateCustomerCommand): Promise<Customer | null> {
        const { id, name, document, email, phone, address } = updateCustomerCommand;
        if( !isValidObjectId(id.value) ) return null;

        const customer = await CustomerModel.findByIdAndUpdate(
            id.value,
            {
                name: name.value,
                document: document.value,
                email: email.value,
                phone: phone.value,
                address: address.value,
            },
            { returnDocument: "after" },
        );

        if( !customer ) return null;

        return CustomerMapper.toDomain(customer);
    }

    async delete(customerId: CustomerId): Promise<void> {
        if( !isValidObjectId(customerId.value) ) return;

        await CustomerModel.findByIdAndDelete(customerId.value);
    }

    async findOneById(customerId: CustomerId): Promise<Customer | null> {
        if( !isValidObjectId(customerId.value) ) return null;

        const customer = await CustomerModel.findById(customerId.value);
        if( !customer ) return null;

        return CustomerMapper.toDomain(customer);
    }

    async findOneByEmail(customerEmail: CustomerEmail): Promise<Customer | null> {
        const customer = await CustomerModel.findOne({ email: customerEmail.value });
        if( !customer ) return null;

        return CustomerMapper.toDomain(customer);
    }

    async findOneByDocument(customerDocument: CustomerDocument): Promise<Customer | null> {
        const customer = await CustomerModel.findOne({ document: customerDocument.value });
        if( !customer ) return null;

        return CustomerMapper.toDomain(customer);
    }

    async findAll(paginationCommand: PaginationCommand): Promise<Customer[]> {
        const { page, limit } = paginationCommand;

        const customers = await CustomerModel.find()
            .sort({ createdAt: -1 })
            .skip( (page.value - 1) * limit.value )
            .limit( limit.value );

        return customers.map((customer) => CustomerMapper.toDomain(customer));
    }
}
