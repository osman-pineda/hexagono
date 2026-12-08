import { EmployeeDocument } from "../value-objects/employee-document";
import { EmployeeEmail } from "../value-objects/employee-email";
import { EmployeeFirstName } from "../value-objects/employee-first-name";
import { EmployeeHireDate } from "../value-objects/employee-hire-date";
import { EmployeeLastName } from "../value-objects/employee-last-name";
import { EmployeePhone } from "../value-objects/employee-phone";
import { EmployeePosition } from "../value-objects/employee-position";
import { EmployeeSalary } from "../value-objects/employee-salary";

export class CreateEmployeeCommand {

    constructor(
        public firstName: EmployeeFirstName,
        public lastName: EmployeeLastName,
        public document: EmployeeDocument,
        public email: EmployeeEmail,
        public phone: EmployeePhone,
        public position: EmployeePosition,
        public salary: EmployeeSalary,
        public hireDate: EmployeeHireDate,
    ){}
}
