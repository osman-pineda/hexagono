import { PermissionId } from "../../../../../../permission/domain/value-objects/permission-id";
import { Role } from "../../../../../domain/entities/role";
import { RoleCreatedAt } from "../../../../../domain/value-objects/role-created-at";
import { RoleDescription } from "../../../../../domain/value-objects/role-description";
import { RoleId } from "../../../../../domain/value-objects/role-id";
import { RoleName } from "../../../../../domain/value-objects/role-name";

export class RoleMapper {

    static toDomain( data: { [key: string]: any } ): Role {
        const { id, _id, name, description, permissions = [], createdAt } = data;
        return new Role(
            new RoleId(String(id ?? _id)),
            new RoleName(name),
            new RoleDescription(description ?? ""),
            (permissions as unknown[]).map((permission) => new PermissionId(String(permission))),
            new RoleCreatedAt(createdAt),
        )
    }
}
