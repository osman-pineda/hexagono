import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PermissionRepositoryPort } from "../../../permission/domain/ports/output/permission-repository.port";
import { UpdateRoleCommand } from "../../domain/commands/update-role.command";
import { RoleRepositoryPort } from "../../domain/ports/output/role-repository.port";
import { RoleDescription } from "../../domain/value-objects/role-description";
import { RoleId } from "../../domain/value-objects/role-id";
import { RoleName } from "../../domain/value-objects/role-name";
import { UpdateRoleRequest } from "../dtos/requests/update-role.request";
import { RoleResponse } from "../dtos/responses/role.response";
import { ensurePermissionsExist } from "../helpers/ensure-permissions-exist.helper";

interface UseCase {
    execute( updateRoleRequest: UpdateRoleRequest ): Promise<RoleResponse>
}

export class UpdateRoleUseCase implements UseCase {

    constructor(
        private readonly roleRepositoryPort: RoleRepositoryPort,
        private readonly permissionRepositoryPort: PermissionRepositoryPort,
    ){}

    async execute(updateRoleRequest: UpdateRoleRequest): Promise<RoleResponse> {
        const { id, name, description, permissions } = updateRoleRequest;

        const roleId = new RoleId(id);
        const roleName = new RoleName(name);
        const roleDescription = new RoleDescription(description);

        const roleExists = await this.roleRepositoryPort.findOneById(roleId);
        if( !roleExists ) throw ManagerError.notFound("Rol no existe");

        const roleByName = await this.roleRepositoryPort.findOneByName(roleName);
        if( roleByName && roleByName.id.value !== roleId.value ) throw ManagerError.conflict("Ya existe un rol con ese nombre");

        const permissionIds = await ensurePermissionsExist(this.permissionRepositoryPort, permissions);

        const command = new UpdateRoleCommand(roleId, roleName, roleDescription, permissionIds);
        const role = await this.roleRepositoryPort.update(command);
        if( !role ) throw ManagerError.notFound("Rol no existe");

        return role.mapToPrimitive();
    }
}
