import { PaginationCommand } from "../../../../../common/domain/commands/pagination.command";
import { PermissionId } from "../../../../permission/domain/value-objects/permission-id";
import { CreateRoleCommand } from "../../commands/create-role.command";
import { UpdateRoleCommand } from "../../commands/update-role.command";
import { Role } from "../../entities/role";
import { RoleId } from "../../value-objects/role-id";
import { RoleName } from "../../value-objects/role-name";

export abstract class RoleRepositoryPort {

    abstract save( createRoleCommand: CreateRoleCommand ): Promise<Role>;
    abstract update( updateRoleCommand: UpdateRoleCommand ): Promise<Role | null>;
    abstract delete( roleId: RoleId ): Promise<void>;
    abstract findOneById( roleId: RoleId ): Promise<Role | null>;
    abstract findOneByName( roleName: RoleName ): Promise<Role | null>;
    abstract findManyByIds( roleIds: RoleId[] ): Promise<Role[]>;
    abstract findAll( paginationCommand: PaginationCommand ): Promise<Role[]>;

    abstract addPermissions( roleId: RoleId, permissionIds: PermissionId[] ): Promise<Role | null>;
    abstract removePermission( roleId: RoleId, permissionId: PermissionId ): Promise<Role | null>;

}
