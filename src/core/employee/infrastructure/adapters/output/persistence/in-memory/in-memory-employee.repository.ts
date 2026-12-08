import { randomUUID } from "node:crypto";
import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { CreateEmployeeCommand } from "../../../../../domain/commands/create-employee.command";
import { UpdateEmployeeCommand } from "../../../../../domain/commands/update-employee.command";
import { Employee } from "../../../../../domain/entities/employee";
import { EmployeeRepositoryPort } from "../../../../../domain/ports/output/employee-repository.port";
import { EmployeeCreatedAt } from "../../../../../domain/value-objects/employee-created-at";
import { EmployeeDocument } from "../../../../../domain/value-objects/employee-document";
import { EmployeeEmail } from "../../../../../domain/value-objects/employee-email";
import { EmployeeId } from "../../../../../domain/value-objects/employee-id";

export class InMemoryEmployeeRepository implements EmployeeRepositoryPort {

    private employees: Employee[] = [];

    async save(createEmployeeCommand: CreateEmployeeCommand): Promise<Employee> {
        const { firstName, lastName, document, email, phone, position, salary, hireDate } = createEmployeeCommand;

        const employee = new Employee(
            new EmployeeId(randomUUID()),
            firstName,
            lastName,
            document,
            email,
            phone,
            position,
            salary,
            hireDate,
            new EmployeeCreatedAt(new Date()),
        );

        this.employees.push(employee);
        return employee;
    }

    async update(updateEmployeeCommand: UpdateEmployeeCommand): Promise<Employee | null> {
        const { id, firstName, lastName, document, email, phone, position, salary, hireDate } = updateEmployeeCommand;

        const employee = this.employees.find((e) => e.id.value === id.value);
        if( !employee ) return null;

        employee.firstName = firstName;
        employee.lastName = lastName;
        employee.document = document;
        employee.email = email;
        employee.phone = phone;
        employee.position = position;
        employee.salary = salary;
        employee.hireDate = hireDate;

        return employee;
    }

    async delete(employeeId: EmployeeId): Promise<void> {
        this.employees = this.employees.filter((e) => e.id.value !== employeeId.value);
    }

    async findOneById(employeeId: EmployeeId): Promise<Employee | null> {
        return this.employees.find((e) => e.id.value === employeeId.value) ?? null;
    }

    async findOneByEmail(employeeEmail: EmployeeEmail): Promise<Employee | null> {
        return this.employees.find((e) => e.email.value === employeeEmail.value) ?? null;
    }

    async findOneByDocument(employeeDocument: EmployeeDocument): Promise<Employee | null> {
        return this.employees.find((e) => e.document.value === employeeDocument.value) ?? null;
    }

    async findAll(paginationCommand: PaginationCommand): Promise<Employee[]> {
        const { page, limit } = paginationCommand;
        const start = (page.value - 1) * limit.value;

        return this.employees.slice(start, start + limit.value);
    }
}
