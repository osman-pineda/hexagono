import { isValidObjectId } from "mongoose";
import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { RoleModel } from "../../../../../../role/infrastructure/adapters/output/persistence/mongo/models/role.model";
import { CreatePermissionCommand } from "../../../../../domain/commands/create-permission.command";
import { UpdatePermissionCommand } from "../../../../../domain/commands/update-permission.command";
import { Permission } from "../../../../../domain/entities/permission";
import { PermissionRepositoryPort } from "../../../../../domain/ports/output/permission-repository.port";
import { PermissionId } from "../../../../../domain/value-objects/permission-id";
import { PermissionName } from "../../../../../domain/value-objects/permission-name";
import { PermissionModel } from "./models/permission.model";
import { PermissionMapper } from "./permission.mapper";

export class MongoPermissionRepository implements PermissionRepositoryPort {

    async save(createPermissionCommand: CreatePermissionCommand): Promise<Permission> {
        const { name, description } = createPermissionCommand;

        const permission = await PermissionModel.create({
            name: name.value,
            description: description.value,
        });

        return PermissionMapper.toDomain(permission);
    }

    async update(updatePermissionCommand: UpdatePermissionCommand): Promise<Permission | null> {
        const { id, name, description } = updatePermissionCommand;
        if( !isValidObjectId(id.value) ) return null;

        const permission = await PermissionModel.findByIdAndUpdate(
            id.value,
            { name: name.value, description: description.value },
            { returnDocument: "after" },
        );

        if( !permission ) return null;

        return PermissionMapper.toDomain(permission);
    }

    async delete(permissionId: PermissionId): Promise<void> {
        if( !isValidObjectId(permissionId.value) ) return;

        await PermissionModel.findByIdAndDelete(permissionId.value);

        await RoleModel.updateMany(
            { permissions: permissionId.value },
            { $pull: { permissions: permissionId.value } },
        );
    }

    async findOneById(permissionId: PermissionId): Promise<Permission | null> {
        if( !isValidObjectId(permissionId.value) ) return null;

        const permission = await PermissionModel.findById(permissionId.value);
        if( !permission ) return null;

        return PermissionMapper.toDomain(permission);
    }

    async findOneByName(permissionName: PermissionName): Promise<Permission | null> {
        const permission = await PermissionModel.findOne({ name: permissionName.value });
        if( !permission ) return null;

        return PermissionMapper.toDomain(permission);
    }

    async findManyByIds(permissionIds: PermissionId[]): Promise<Permission[]> {
        const ids = permissionIds.map((p) => p.value).filter((id) => isValidObjectId(id));
        if( ids.length === 0 ) return [];

        const permissions = await PermissionModel.find({ _id: { $in: ids } });

        return permissions.map((permission) => PermissionMapper.toDomain(permission));
    }

    async findAll(paginationCommand: PaginationCommand): Promise<Permission[]> {
        const { page, limit } = paginationCommand;

        const permissions = await PermissionModel.find()
            .sort({ name: 1 })
            .skip( (page.value - 1) * limit.value )
            .limit( limit.value );

        return permissions.map((permission) => PermissionMapper.toDomain(permission));
    }
}
