import { DEFAULT_ROLE } from "../../domain/constants/default-roles";
import { RoleRepositoryPort } from "../../domain/ports/output/role-repository.port";
import { RoleId } from "../../domain/value-objects/role-id";
import { RoleName } from "../../domain/value-objects/role-name";

export async function getDefaultRoles( roleRepositoryPort: RoleRepositoryPort ): Promise<RoleId[]> {
    const defaultRole = await roleRepositoryPort.findOneByName( new RoleName(DEFAULT_ROLE) );

    return defaultRole ? [defaultRole.id] : [];
}
