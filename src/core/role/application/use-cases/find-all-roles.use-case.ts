import { PaginationRequest } from "../../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";
import { PaginationLimit } from "../../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../../common/domain/value-objects/pagination-page";
import { RoleRepositoryPort } from "../../domain/ports/output/role-repository.port";
import { RoleResponse } from "../dtos/responses/role.response";

interface UseCase {
    execute( paginationRequest: PaginationRequest ): Promise<RoleResponse[]>
}

export class FindAllRolesUseCase implements UseCase {

    constructor(
        private readonly roleRepositoryPort: RoleRepositoryPort,
    ){}

    async execute(paginationRequest: PaginationRequest): Promise<RoleResponse[]> {
        const { page = 1, limit = 10 } = paginationRequest;

        const command = new PaginationCommand(
            new PaginationPage(page),
            new PaginationLimit(limit),
        );

        const roles = await this.roleRepositoryPort.findAll(command);

        return roles.map((role) => role.mapToPrimitive());
    }
}
