import { PermissionDescription } from "../value-objects/permission-description";
import { PermissionName } from "../value-objects/permission-name";

export class CreatePermissionCommand {

    constructor(
        public name: PermissionName,
        public description: PermissionDescription,
    ){}
}
