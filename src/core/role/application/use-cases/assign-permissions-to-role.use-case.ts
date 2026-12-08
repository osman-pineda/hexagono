import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PermissionRepositoryPort } from "../../../permission/domain/ports/output/permission-repository.port";
import { RoleRepositoryPort } from "../../domain/ports/output/role-repository.port";
import { RoleId } from "../../domain/value-objects/role-id";
import { AssignPermissionsRequest } from "../dtos/requests/assign-permissions.request";
import { RoleResponse } from "../dtos/responses/role.response";
import { ensurePermissionsExist } from "../helpers/ensure-permissions-exist.helper";

interface UseCase {
    execute( assignPermissionsRequest: AssignPermissionsRequest ): Promise<RoleResponse>
}

export class AssignPermissionsToRoleUseCase implements UseCase {

    constructor(
        private readonly roleRepositoryPort: RoleRepositoryPort,
        private readonly permissionRepositoryPort: PermissionRepositoryPort,
    ){}

    async execute(assignPermissionsRequest: AssignPermissionsRequest): Promise<RoleResponse> {
        const { roleId, permissions } = assignPermissionsRequest;

        const id = new RoleId(roleId);

        const roleExists = await this.roleRepositoryPort.findOneById(id);
        if( !roleExists ) throw ManagerError.notFound("Rol no existe");

        const permissionIds = await ensurePermissionsExist(this.permissionRepositoryPort, permissions);

        const role = await this.roleRepositoryPort.addPermissions(id, permissionIds);
        if( !role ) throw ManagerError.notFound("Rol no existe");

        return role.mapToPrimitive();
    }
}
