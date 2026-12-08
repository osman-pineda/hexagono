import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PermissionRepositoryPort } from "../../domain/ports/output/permission-repository.port";
import { PermissionId } from "../../domain/value-objects/permission-id";
import { PermissionResponse } from "../dtos/responses/permission.response";

interface UseCase {
    execute( permissionId: string ): Promise<PermissionResponse>
}

export class FindOnePermissionByIdUseCase implements UseCase {

    constructor(
        private readonly permissionRepositoryPort: PermissionRepositoryPort,
    ){}

    async execute(permissionId: string): Promise<PermissionResponse> {
        const permission = await this.permissionRepositoryPort.findOneById( new PermissionId(permissionId) );

        if( !permission ) throw ManagerError.notFound("Permiso no existe");

        return permission.mapToPrimitive();
    }
}
