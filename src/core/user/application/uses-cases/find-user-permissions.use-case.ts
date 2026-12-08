import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PermissionRepositoryPort } from "../../../permission/domain/ports/output/permission-repository.port";
import { PermissionId } from "../../../permission/domain/value-objects/permission-id";
import { RoleRepositoryPort } from "../../../role/domain/ports/output/role-repository.port";
import { UserRepositoryPort } from "../../domain/ports/output/user-repository.port";
import { UserId } from "../../domain/value-objects/user-id";
import { UserPermissionsResponse } from "../dtos/responses/user-permissions.response";

interface UseCase {
    execute( userId: string ): Promise<UserPermissionsResponse>
}

export class FindUserPermissionsUseCase implements UseCase {

    constructor(
        private readonly userRepositoryPort: UserRepositoryPort,
        private readonly roleRepositoryPort: RoleRepositoryPort,
        private readonly permissionRepositoryPort: PermissionRepositoryPort,
    ){}

    async execute(userId: string): Promise<UserPermissionsResponse> {
        const user = await this.userRepositoryPort.findOneById( new UserId(userId) );
        if( !user ) throw ManagerError.notFound("Usuario no existe");

        const roles = await this.roleRepositoryPort.findManyByIds(user.roles);

        const permissionIds = [...new Set( roles.flatMap((role) => role.permissions.map((p) => p.value)) )];
        const permissions = await this.permissionRepositoryPort.findManyByIds( permissionIds.map((id) => new PermissionId(id)) );

        return {
            userId: user.id.value,
            roles: roles.map((role) => ({ id: role.id.value, name: role.name.value })),
            permissions: permissions.map((permission) => permission.name.value).sort(),
        };
    }
}
