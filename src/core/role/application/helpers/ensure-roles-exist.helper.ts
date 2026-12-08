import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { RoleRepositoryPort } from "../../domain/ports/output/role-repository.port";
import { RoleId } from "../../domain/value-objects/role-id";

export async function ensureRolesExist(
    roleRepositoryPort: RoleRepositoryPort,
    roleIds: string[],
): Promise<RoleId[]> {
    const uniqueIds = [...new Set(roleIds)].map((id) => new RoleId(id));
    if( uniqueIds.length === 0 ) return [];

    const roles = await roleRepositoryPort.findManyByIds(uniqueIds);
    if( roles.length !== uniqueIds.length ) {
        const found = new Set(roles.map((r) => r.id.value));
        const missing = uniqueIds.filter((id) => !found.has(id.value)).map((id) => id.value);
        throw ManagerError.notFound(`Roles no existen: ${missing.join(", ")}`);
    }

    return uniqueIds;
}
