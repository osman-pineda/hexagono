import { PaginationRequest } from "../../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";
import { PaginationLimit } from "../../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../../common/domain/value-objects/pagination-page";
import { PermissionRepositoryPort } from "../../domain/ports/output/permission-repository.port";
import { PermissionResponse } from "../dtos/responses/permission.response";

interface UseCase {
    execute( paginationRequest: PaginationRequest ): Promise<PermissionResponse[]>
}

export class FindAllPermissionsUseCase implements UseCase {

    constructor(
        private readonly permissionRepositoryPort: PermissionRepositoryPort,
    ){}

    async execute(paginationRequest: PaginationRequest): Promise<PermissionResponse[]> {
        const { page = 1, limit = 10 } = paginationRequest;

        const command = new PaginationCommand(
            new PaginationPage(page),
            new PaginationLimit(limit),
        );

        const permissions = await this.permissionRepositoryPort.findAll(command);

        return permissions.map((permission) => permission.mapToPrimitive());
    }
}
