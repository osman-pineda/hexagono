import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { CreatePermissionCommand } from "../../domain/commands/create-permission.command";
import { PermissionRepositoryPort } from "../../domain/ports/output/permission-repository.port";
import { PermissionDescription } from "../../domain/value-objects/permission-description";
import { PermissionName } from "../../domain/value-objects/permission-name";
import { CreatePermissionRequest } from "../dtos/requests/create-permission.request";
import { PermissionResponse } from "../dtos/responses/permission.response";

interface UseCase {
    execute( createPermissionRequest: CreatePermissionRequest ): Promise<PermissionResponse>
}

export class CreatePermissionUseCase implements UseCase {

    constructor(
        private readonly permissionRepositoryPort: PermissionRepositoryPort,
    ){}

    async execute(createPermissionRequest: CreatePermissionRequest): Promise<PermissionResponse> {
        const { name, description } = createPermissionRequest;

        const command = new CreatePermissionCommand(
            new PermissionName(name),
            new PermissionDescription(description),
        );

        const permissionExists = await this.permissionRepositoryPort.findOneByName(command.name);
        if( permissionExists ) throw ManagerError.conflict("Ya existe un permiso con ese nombre");

        const permission = await this.permissionRepositoryPort.save(command);

        return permission.mapToPrimitive();
    }
}
