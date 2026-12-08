import { PermissionId } from "../../../permission/domain/value-objects/permission-id";
import { RoleDescription } from "../value-objects/role-description";
import { RoleName } from "../value-objects/role-name";

export class CreateRoleCommand {

    constructor(
        public name: RoleName,
        public description: RoleDescription,
        public permissions: PermissionId[],
    ){}
}
