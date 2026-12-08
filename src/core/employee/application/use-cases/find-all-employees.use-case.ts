import { PaginationRequest } from "../../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";
import { PaginationLimit } from "../../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../../common/domain/value-objects/pagination-page";
import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { EmployeeResponse } from "../dtos/responses/employee.response";

interface UseCase {
    execute( paginationRequest: PaginationRequest ): Promise<EmployeeResponse[]>
}

export class FindAllEmployeesUseCase implements UseCase {

    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort,
    ){}

    async execute(paginationRequest: PaginationRequest): Promise<EmployeeResponse[]> {
        const { page = 1, limit = 10 } = paginationRequest;

        const command = new PaginationCommand(
            new PaginationPage(page),
            new PaginationLimit(limit),
        );

        const employees = await this.employeeRepositoryPort.findAll(command);

        return employees.map((employee) => employee.mapToPrimitive());
    }
}
