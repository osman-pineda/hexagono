import { PermissionId } from "../../../permission/domain/value-objects/permission-id";
import { RoleDescription } from "../value-objects/role-description";
import { RoleId } from "../value-objects/role-id";
import { RoleName } from "../value-objects/role-name";

export class UpdateRoleCommand {

    constructor(
        public id: RoleId,
        public name: RoleName,
        public description: RoleDescription,
        public permissions: PermissionId[],
    ){}
}
