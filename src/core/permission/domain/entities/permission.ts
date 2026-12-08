import { PermissionCreatedAt } from "../value-objects/permission-created-at";
import { PermissionDescription } from "../value-objects/permission-description";
import { PermissionId } from "../value-objects/permission-id";
import { PermissionName } from "../value-objects/permission-name";

export class Permission {

    constructor(
        public id: PermissionId,
        public name: PermissionName,
        public description: PermissionDescription,
        public createdAt: PermissionCreatedAt,
    ) { }

    public mapToPrimitive() {
        return {
            id: this.id.value,
            name: this.name.value,
            description: this.description.value,
            createdAt: this.createdAt.value,
        }
    }
}
