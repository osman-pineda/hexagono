import { PermissionId } from "../../../permission/domain/value-objects/permission-id";
import { RoleCreatedAt } from "../value-objects/role-created-at";
import { RoleDescription } from "../value-objects/role-description";
import { RoleId } from "../value-objects/role-id";
import { RoleName } from "../value-objects/role-name";

export class Role {

    constructor(
        public id: RoleId,
        public name: RoleName,
        public description: RoleDescription,
        public permissions: PermissionId[],
        public createdAt: RoleCreatedAt,
    ) { }

    public mapToPrimitive() {
        return {
            id: this.id.value,
            name: this.name.value,
            description: this.description.value,
            permissions: this.permissions.map((permission) => permission.value),
            createdAt: this.createdAt.value,
        }
    }
}
