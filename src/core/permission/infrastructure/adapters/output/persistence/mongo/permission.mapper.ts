import { Permission } from "../../../../../domain/entities/permission";
import { PermissionCreatedAt } from "../../../../../domain/value-objects/permission-created-at";
import { PermissionDescription } from "../../../../../domain/value-objects/permission-description";
import { PermissionId } from "../../../../../domain/value-objects/permission-id";
import { PermissionName } from "../../../../../domain/value-objects/permission-name";

export class PermissionMapper {

    static toDomain( data: { [key: string]: any } ): Permission {
        const { id, _id, name, description, createdAt } = data;
        return new Permission(
            new PermissionId(String(id ?? _id)),
            new PermissionName(name),
            new PermissionDescription(description ?? ""),
            new PermissionCreatedAt(createdAt),
        )
    }
}
