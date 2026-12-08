import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { UpdateEmployeeCommand } from "../../domain/commands/update-employee.command";
import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { EmployeeDocument } from "../../domain/value-objects/employee-document";
import { EmployeeEmail } from "../../domain/value-objects/employee-email";
import { EmployeeFirstName } from "../../domain/value-objects/employee-first-name";
import { EmployeeHireDate } from "../../domain/value-objects/employee-hire-date";
import { EmployeeId } from "../../domain/value-objects/employee-id";
import { EmployeeLastName } from "../../domain/value-objects/employee-last-name";
import { EmployeePhone } from "../../domain/value-objects/employee-phone";
import { EmployeePosition } from "../../domain/value-objects/employee-position";
import { EmployeeSalary } from "../../domain/value-objects/employee-salary";
import { UpdateEmployeeRequest } from "../dtos/requests/update-employee.request";
import { EmployeeResponse } from "../dtos/responses/employee.response";

interface UseCase {
    execute( updateEmployeeRequest: UpdateEmployeeRequest ): Promise<EmployeeResponse>
}

export class UpdateEmployeeUseCase implements UseCase {

    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort,
    ){}

    async execute(updateEmployeeRequest: UpdateEmployeeRequest): Promise<EmployeeResponse> {
        const { id, firstName, lastName, document, email, phone, position, salary, hireDate } = updateEmployeeRequest;

        const command = new UpdateEmployeeCommand(
            new EmployeeId(id),
            new EmployeeFirstName(firstName),
            new EmployeeLastName(lastName),
            new EmployeeDocument(document),
            new EmployeeEmail(email),
            new EmployeePhone(phone),
            new EmployeePosition(position),
            new EmployeeSalary(salary),
            new EmployeeHireDate(hireDate),
        );

        const employeeExists = await this.employeeRepositoryPort.findOneById(command.id);
        if( !employeeExists ) throw ManagerError.notFound("Empleado no existe");

        const employeeByDocument = await this.employeeRepositoryPort.findOneByDocument(command.document);
        if( employeeByDocument && employeeByDocument.id.value !== command.id.value ) throw ManagerError.conflict("Ya existe un empleado con ese documento");

        const employeeByEmail = await this.employeeRepositoryPort.findOneByEmail(command.email);
        if( employeeByEmail && employeeByEmail.id.value !== command.id.value ) throw ManagerError.conflict("Ya existe un empleado con ese email");

        const employee = await this.employeeRepositoryPort.update(command);
        if( !employee ) throw ManagerError.notFound("Empleado no existe");

        return employee.mapToPrimitive();
    }
}
