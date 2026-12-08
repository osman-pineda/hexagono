import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { CreateEmployeeCommand } from "../../domain/commands/create-employee.command";
import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { EmployeeDocument } from "../../domain/value-objects/employee-document";
import { EmployeeEmail } from "../../domain/value-objects/employee-email";
import { EmployeeFirstName } from "../../domain/value-objects/employee-first-name";
import { EmployeeHireDate } from "../../domain/value-objects/employee-hire-date";
import { EmployeeLastName } from "../../domain/value-objects/employee-last-name";
import { EmployeePhone } from "../../domain/value-objects/employee-phone";
import { EmployeePosition } from "../../domain/value-objects/employee-position";
import { EmployeeSalary } from "../../domain/value-objects/employee-salary";
import { CreateEmployeeRequest } from "../dtos/requests/create-employee.request";
import { EmployeeResponse } from "../dtos/responses/employee.response";

interface UseCase {
    execute( createEmployeeRequest: CreateEmployeeRequest ): Promise<EmployeeResponse>
}

export class CreateEmployeeUseCase implements UseCase {

    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort,
    ){}

    async execute(createEmployeeRequest: CreateEmployeeRequest): Promise<EmployeeResponse> {
        const { firstName, lastName, document, email, phone, position, salary, hireDate } = createEmployeeRequest;

        const command = new CreateEmployeeCommand(
            new EmployeeFirstName(firstName),
            new EmployeeLastName(lastName),
            new EmployeeDocument(document),
            new EmployeeEmail(email),
            new EmployeePhone(phone),
            new EmployeePosition(position),
            new EmployeeSalary(salary),
            new EmployeeHireDate(hireDate),
        );

        const employeeByDocument = await this.employeeRepositoryPort.findOneByDocument(command.document);
        if( employeeByDocument ) throw ManagerError.conflict("Ya existe un empleado con ese documento");

        const employeeByEmail = await this.employeeRepositoryPort.findOneByEmail(command.email);
        if( employeeByEmail ) throw ManagerError.conflict("Ya existe un empleado con ese email");

        const employee = await this.employeeRepositoryPort.save(command);

        return employee.mapToPrimitive();
    }
}
