import { isValidObjectId } from "mongoose";
import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { PermissionId } from "../../../../../../permission/domain/value-objects/permission-id";
import { UserModel } from "../../../../../../user/infrastructure/adapters/output/persistence/mongo/models/user.model";
import { CreateRoleCommand } from "../../../../../domain/commands/create-role.command";
import { UpdateRoleCommand } from "../../../../../domain/commands/update-role.command";
import { Role } from "../../../../../domain/entities/role";
import { RoleRepositoryPort } from "../../../../../domain/ports/output/role-repository.port";
import { RoleId } from "../../../../../domain/value-objects/role-id";
import { RoleName } from "../../../../../domain/value-objects/role-name";
import { RoleModel } from "./models/role.model";
import { RoleMapper } from "./role.mapper";

export class MongoRoleRepository implements RoleRepositoryPort {

    async save(createRoleCommand: CreateRoleCommand): Promise<Role> {
        const { name, description, permissions } = createRoleCommand;

        const role = await RoleModel.create({
            name: name.value,
            description: description.value,
            permissions: permissions.map((permission) => permission.value),
        });

        return RoleMapper.toDomain(role);
    }

    async update(updateRoleCommand: UpdateRoleCommand): Promise<Role | null> {
        const { id, name, description, permissions } = updateRoleCommand;
        if( !isValidObjectId(id.value) ) return null;

        const role = await RoleModel.findByIdAndUpdate(
            id.value,
            {
                name: name.value,
                description: description.value,
                permissions: permissions.map((permission) => permission.value),
            },
            { returnDocument: "after" },
        );

        if( !role ) return null;

        return RoleMapper.toDomain(role);
    }

    async delete(roleId: RoleId): Promise<void> {
        if( !isValidObjectId(roleId.value) ) return;

        await RoleModel.findByIdAndDelete(roleId.value);

        await UserModel.updateMany(
            { roles: roleId.value },
            { $pull: { roles: roleId.value } },
        );
    }

    async findOneById(roleId: RoleId): Promise<Role | null> {
        if( !isValidObjectId(roleId.value) ) return null;

        const role = await RoleModel.findById(roleId.value);
        if( !role ) return null;

        return RoleMapper.toDomain(role);
    }

    async findOneByName(roleName: RoleName): Promise<Role | null> {
        const role = await RoleModel.findOne({ name: roleName.value });
        if( !role ) return null;

        return RoleMapper.toDomain(role);
    }

    async findManyByIds(roleIds: RoleId[]): Promise<Role[]> {
        const ids = roleIds.map((r) => r.value).filter((id) => isValidObjectId(id));
        if( ids.length === 0 ) return [];

        const roles = await RoleModel.find({ _id: { $in: ids } });

        return roles.map((role) => RoleMapper.toDomain(role));
    }

    async findAll(paginationCommand: PaginationCommand): Promise<Role[]> {
        const { page, limit } = paginationCommand;

        const roles = await RoleModel.find()
            .sort({ name: 1 })
            .skip( (page.value - 1) * limit.value )
            .limit( limit.value );

        return roles.map((role) => RoleMapper.toDomain(role));
    }

    async addPermissions(roleId: RoleId, permissionIds: PermissionId[]): Promise<Role | null> {
        if( !isValidObjectId(roleId.value) ) return null;

        const role = await RoleModel.findByIdAndUpdate(
            roleId.value,
            { $addToSet: { permissions: { $each: permissionIds.map((p) => p.value) } } },
            { returnDocument: "after" },
        );

        if( !role ) return null;

        return RoleMapper.toDomain(role);
    }

    async removePermission(roleId: RoleId, permissionId: PermissionId): Promise<Role | null> {
        if( !isValidObjectId(roleId.value) ) return null;

        const role = await RoleModel.findByIdAndUpdate(
            roleId.value,
            { $pull: { permissions: permissionId.value } },
            { returnDocument: "after" },
        );

        if( !role ) return null;

        return RoleMapper.toDomain(role);
    }
}
