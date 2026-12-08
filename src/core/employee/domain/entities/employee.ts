import { EmployeeCreatedAt } from "../value-objects/employee-created-at";
import { EmployeeDocument } from "../value-objects/employee-document";
import { EmployeeEmail } from "../value-objects/employee-email";
import { EmployeeFirstName } from "../value-objects/employee-first-name";
import { EmployeeHireDate } from "../value-objects/employee-hire-date";
import { EmployeeId } from "../value-objects/employee-id";
import { EmployeeLastName } from "../value-objects/employee-last-name";
import { EmployeePhone } from "../value-objects/employee-phone";
import { EmployeePosition } from "../value-objects/employee-position";
import { EmployeeSalary } from "../value-objects/employee-salary";

export class Employee {

    constructor(
        public id: EmployeeId,
        public firstName: EmployeeFirstName,
        public lastName: EmployeeLastName,
        public document: EmployeeDocument,
        public email: EmployeeEmail,
        public phone: EmployeePhone,
        public position: EmployeePosition,
        public salary: EmployeeSalary,
        public hireDate: EmployeeHireDate,
        public createdAt: EmployeeCreatedAt,
    ) { }

    public mapToPrimitive() {
        return {
            id: this.id.value,
            firstName: this.firstName.value,
            lastName: this.lastName.value,
            document: this.document.value,
            email: this.email.value,
            phone: this.phone.value,
            position: this.position.value,
            salary: this.salary.value,
            hireDate: this.hireDate.value,
            createdAt: this.createdAt.value,
        }
    }
}
