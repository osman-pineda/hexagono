import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PermissionRepositoryPort } from "../../../permission/domain/ports/output/permission-repository.port";
import { PermissionId } from "../../../permission/domain/value-objects/permission-id";

export async function ensurePermissionsExist(
    permissionRepositoryPort: PermissionRepositoryPort,
    permissionIds: string[],
): Promise<PermissionId[]> {
    const uniqueIds = [...new Set(permissionIds)].map((id) => new PermissionId(id));
    if( uniqueIds.length === 0 ) return [];

    const permissions = await permissionRepositoryPort.findManyByIds(uniqueIds);
    if( permissions.length !== uniqueIds.length ) {
        const found = new Set(permissions.map((p) => p.id.value));
        const missing = uniqueIds.filter((id) => !found.has(id.value)).map((id) => id.value);
        throw ManagerError.notFound(`Permisos no existen: ${missing.join(", ")}`);
    }

    return uniqueIds;
}
