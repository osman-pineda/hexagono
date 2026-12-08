import { PaginationCommand } from "../../../../../common/domain/commands/pagination.command";
import { CreatePermissionCommand } from "../../commands/create-permission.command";
import { UpdatePermissionCommand } from "../../commands/update-permission.command";
import { Permission } from "../../entities/permission";
import { PermissionId } from "../../value-objects/permission-id";
import { PermissionName } from "../../value-objects/permission-name";

export abstract class PermissionRepositoryPort {

    abstract save( createPermissionCommand: CreatePermissionCommand ): Promise<Permission>;
    abstract update( updatePermissionCommand: UpdatePermissionCommand ): Promise<Permission | null>;
    abstract delete( permissionId: PermissionId ): Promise<void>;
    abstract findOneById( permissionId: PermissionId ): Promise<Permission | null>;
    abstract findOneByName( permissionName: PermissionName ): Promise<Permission | null>;
    abstract findManyByIds( permissionIds: PermissionId[] ): Promise<Permission[]>;
    abstract findAll( paginationCommand: PaginationCommand ): Promise<Permission[]>;

}
