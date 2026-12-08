import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { EmployeeId } from "../../domain/value-objects/employee-id";

interface UseCase {
    execute( employeeId: string ): Promise<void>
}

export class DeleteEmployeeUseCase implements UseCase {

    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort,
    ){}

    async execute(employeeId: string): Promise<void> {
        const id = new EmployeeId(employeeId);

        const employee = await this.employeeRepositoryPort.findOneById(id);
        if( !employee ) throw ManagerError.notFound("Empleado no existe");

        return this.employeeRepositoryPort.delete(id);
    }
}
