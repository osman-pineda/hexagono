import { isValidObjectId } from "mongoose";
import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { CreateEmployeeCommand } from "../../../../../domain/commands/create-employee.command";
import { UpdateEmployeeCommand } from "../../../../../domain/commands/update-employee.command";
import { Employee } from "../../../../../domain/entities/employee";
import { EmployeeRepositoryPort } from "../../../../../domain/ports/output/employee-repository.port";
import { EmployeeDocument } from "../../../../../domain/value-objects/employee-document";
import { EmployeeEmail } from "../../../../../domain/value-objects/employee-email";
import { EmployeeId } from "../../../../../domain/value-objects/employee-id";
import { EmployeeMapper } from "./employee.mapper";
import { EmployeeModel } from "./models/employee.model";

export class MongoEmployeeRepository implements EmployeeRepositoryPort {

    async save(createEmployeeCommand: CreateEmployeeCommand): Promise<Employee> {
        const { firstName, lastName, document, email, phone, position, salary, hireDate } = createEmployeeCommand;

        const employee = await EmployeeModel.create({
            firstName: firstName.value,
            lastName: lastName.value,
            document: document.value,
            email: email.value,
            phone: phone.value,
            position: position.value,
            salary: salary.value,
            hireDate: hireDate.value,
        });

        return EmployeeMapper.toDomain(employee);
    }

    async update(updateEmployeeCommand: UpdateEmployeeCommand): Promise<Employee | null> {
        const { id, firstName, lastName, document, email, phone, position, salary, hireDate } = updateEmployeeCommand;
        if( !isValidObjectId(id.value) ) return null;

        const employee = await EmployeeModel.findByIdAndUpdate(
            id.value,
            {
                firstName: firstName.value,
                lastName: lastName.value,
                document: document.value,
                email: email.value,
                phone: phone.value,
                position: position.value,
                salary: salary.value,
                hireDate: hireDate.value,
            },
            { returnDocument: "after" },
        );

        if( !employee ) return null;

        return EmployeeMapper.toDomain(employee);
    }

    async delete(employeeId: EmployeeId): Promise<void> {
        if( !isValidObjectId(employeeId.value) ) return;

        await EmployeeModel.findByIdAndDelete(employeeId.value);
    }

    async findOneById(employeeId: EmployeeId): Promise<Employee | null> {
        if( !isValidObjectId(employeeId.value) ) return null;

        const employee = await EmployeeModel.findById(employeeId.value);
        if( !employee ) return null;

        return EmployeeMapper.toDomain(employee);
    }

    async findOneByEmail(employeeEmail: EmployeeEmail): Promise<Employee | null> {
        const employee = await EmployeeModel.findOne({ email: employeeEmail.value });
        if( !employee ) return null;

        return EmployeeMapper.toDomain(employee);
    }

    async findOneByDocument(employeeDocument: EmployeeDocument): Promise<Employee | null> {
        const employee = await EmployeeModel.findOne({ document: employeeDocument.value });
        if( !employee ) return null;

        return EmployeeMapper.toDomain(employee);
    }

    async findAll(paginationCommand: PaginationCommand): Promise<Employee[]> {
        const { page, limit } = paginationCommand;

        const employees = await EmployeeModel.find()
            .sort({ createdAt: -1 })
            .skip( (page.value - 1) * limit.value )
            .limit( limit.value );

        return employees.map((employee) => EmployeeMapper.toDomain(employee));
    }
}
