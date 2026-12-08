import { Employee } from "../../../../../domain/entities/employee";
import { EmployeeCreatedAt } from "../../../../../domain/value-objects/employee-created-at";
import { EmployeeDocument } from "../../../../../domain/value-objects/employee-document";
import { EmployeeEmail } from "../../../../../domain/value-objects/employee-email";
import { EmployeeFirstName } from "../../../../../domain/value-objects/employee-first-name";
import { EmployeeHireDate } from "../../../../../domain/value-objects/employee-hire-date";
import { EmployeeId } from "../../../../../domain/value-objects/employee-id";
import { EmployeeLastName } from "../../../../../domain/value-objects/employee-last-name";
import { EmployeePhone } from "../../../../../domain/value-objects/employee-phone";
import { EmployeePosition } from "../../../../../domain/value-objects/employee-position";
import { EmployeeSalary } from "../../../../../domain/value-objects/employee-salary";

export class EmployeeMapper {

    static toDomain( data: { [key: string]: any } ): Employee {
        const { id, _id, firstName, lastName, document, email, phone, position, salary, hireDate, createdAt } = data;
        return new Employee(
            new EmployeeId(String(id ?? _id)),
            new EmployeeFirstName(firstName),
            new EmployeeLastName(lastName),
            new EmployeeDocument(document),
            new EmployeeEmail(email),
            new EmployeePhone(phone),
            new EmployeePosition(position),
            new EmployeeSalary(salary),
            new EmployeeHireDate(hireDate),
            new EmployeeCreatedAt(createdAt),
        )
    }
}
