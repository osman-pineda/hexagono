import { PermissionDescription } from "../value-objects/permission-description";
import { PermissionId } from "../value-objects/permission-id";
import { PermissionName } from "../value-objects/permission-name";

export class UpdatePermissionCommand {

    constructor(
        public id: PermissionId,
        public name: PermissionName,
        public description: PermissionDescription,
    ){}
}
