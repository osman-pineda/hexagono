import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { UpdatePermissionCommand } from "../../domain/commands/update-permission.command";
import { PermissionRepositoryPort } from "../../domain/ports/output/permission-repository.port";
import { PermissionDescription } from "../../domain/value-objects/permission-description";
import { PermissionId } from "../../domain/value-objects/permission-id";
import { PermissionName } from "../../domain/value-objects/permission-name";
import { UpdatePermissionRequest } from "../dtos/requests/update-permission.request";
import { PermissionResponse } from "../dtos/responses/permission.response";

interface UseCase {
    execute( updatePermissionRequest: UpdatePermissionRequest ): Promise<PermissionResponse>
}

export class UpdatePermissionUseCase implements UseCase {

    constructor(
        private readonly permissionRepositoryPort: PermissionRepositoryPort,
    ){}

    async execute(updatePermissionRequest: UpdatePermissionRequest): Promise<PermissionResponse> {
        const { id, name, description } = updatePermissionRequest;

        const command = new UpdatePermissionCommand(
            new PermissionId(id),
            new PermissionName(name),
            new PermissionDescription(description),
        );

        const permissionExists = await this.permissionRepositoryPort.findOneById(command.id);
        if( !permissionExists ) throw ManagerError.notFound("Permiso no existe");

        const permissionByName = await this.permissionRepositoryPort.findOneByName(command.name);
        if( permissionByName && permissionByName.id.value !== command.id.value ) throw ManagerError.conflict("Ya existe un permiso con ese nombre");

        const permission = await this.permissionRepositoryPort.update(command);
        if( !permission ) throw ManagerError.notFound("Permiso no existe");

        return permission.mapToPrimitive();
    }
}
