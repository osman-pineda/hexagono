import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PermissionId } from "../../../permission/domain/value-objects/permission-id";
import { RoleRepositoryPort } from "../../domain/ports/output/role-repository.port";
import { RoleId } from "../../domain/value-objects/role-id";
import { RoleResponse } from "../dtos/responses/role.response";

interface UseCase {
    execute( roleId: string, permissionId: string ): Promise<RoleResponse>
}

export class RemovePermissionFromRoleUseCase implements UseCase {

    constructor(
        private readonly roleRepositoryPort: RoleRepositoryPort,
    ){}

    async execute(roleId: string, permissionId: string): Promise<RoleResponse> {
        const id = new RoleId(roleId);
        const permission = new PermissionId(permissionId);

        const roleExists = await this.roleRepositoryPort.findOneById(id);
        if( !roleExists ) throw ManagerError.notFound("Rol no existe");

        const hasPermission = roleExists.permissions.some((p) => p.value === permission.value);
        if( !hasPermission ) throw ManagerError.notFound("El rol no tiene asignado ese permiso");

        const role = await this.roleRepositoryPort.removePermission(id, permission);
        if( !role ) throw ManagerError.notFound("Rol no existe");

        return role.mapToPrimitive();
    }
}
