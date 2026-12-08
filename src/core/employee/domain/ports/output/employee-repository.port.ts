import { PaginationCommand } from "../../../../../common/domain/commands/pagination.command";
import { CreateEmployeeCommand } from "../../commands/create-employee.command";
import { UpdateEmployeeCommand } from "../../commands/update-employee.command";
import { Employee } from "../../entities/employee";
import { EmployeeDocument } from "../../value-objects/employee-document";
import { EmployeeEmail } from "../../value-objects/employee-email";
import { EmployeeId } from "../../value-objects/employee-id";

export abstract class EmployeeRepositoryPort {

    abstract save( createEmployeeCommand: CreateEmployeeCommand ): Promise<Employee>;
    abstract update( updateEmployeeCommand: UpdateEmployeeCommand ): Promise<Employee | null>;
    abstract delete( employeeId: EmployeeId ): Promise<void>;
    abstract findOneById( employeeId: EmployeeId ): Promise<Employee | null>;
    abstract findOneByEmail( employeeEmail: EmployeeEmail ): Promise<Employee | null>;
    abstract findOneByDocument( employeeDocument: EmployeeDocument ): Promise<Employee | null>;
    abstract findAll( paginationCommand: PaginationCommand ): Promise<Employee[]>;

}
