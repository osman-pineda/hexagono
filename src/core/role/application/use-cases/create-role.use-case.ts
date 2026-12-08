import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PermissionRepositoryPort } from "../../../permission/domain/ports/output/permission-repository.port";
import { CreateRoleCommand } from "../../domain/commands/create-role.command";
import { RoleRepositoryPort } from "../../domain/ports/output/role-repository.port";
import { RoleDescription } from "../../domain/value-objects/role-description";
import { RoleName } from "../../domain/value-objects/role-name";
import { CreateRoleRequest } from "../dtos/requests/create-role.request";
import { RoleResponse } from "../dtos/responses/role.response";
import { ensurePermissionsExist } from "../helpers/ensure-permissions-exist.helper";

interface UseCase {
    execute( createRoleRequest: CreateRoleRequest ): Promise<RoleResponse>
}

export class CreateRoleUseCase implements UseCase {

    constructor(
        private readonly roleRepositoryPort: RoleRepositoryPort,
        private readonly permissionRepositoryPort: PermissionRepositoryPort,
    ){}

    async execute(createRoleRequest: CreateRoleRequest): Promise<RoleResponse> {
        const { name, description, permissions } = createRoleRequest;

        const roleName = new RoleName(name);
        const roleDescription = new RoleDescription(description);

        const roleExists = await this.roleRepositoryPort.findOneByName(roleName);
        if( roleExists ) throw ManagerError.conflict("Ya existe un rol con ese nombre");

        const permissionIds = await ensurePermissionsExist(this.permissionRepositoryPort, permissions);

        const command = new CreateRoleCommand(roleName, roleDescription, permissionIds);
        const role = await this.roleRepositoryPort.save(command);

        return role.mapToPrimitive();
    }
}
