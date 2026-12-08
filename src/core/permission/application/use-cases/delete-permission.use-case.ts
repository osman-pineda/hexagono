import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PermissionRepositoryPort } from "../../domain/ports/output/permission-repository.port";
import { PermissionId } from "../../domain/value-objects/permission-id";

interface UseCase {
    execute( permissionId: string ): Promise<void>
}

export class DeletePermissionUseCase implements UseCase {

    constructor(
        private readonly permissionRepositoryPort: PermissionRepositoryPort,
    ){}

    async execute(permissionId: string): Promise<void> {
        const id = new PermissionId(permissionId);

        const permission = await this.permissionRepositoryPort.findOneById(id);
        if( !permission ) throw ManagerError.notFound("Permiso no existe");

        return this.permissionRepositoryPort.delete(id);
    }
}
