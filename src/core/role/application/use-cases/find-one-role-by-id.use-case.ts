import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { RoleRepositoryPort } from "../../domain/ports/output/role-repository.port";
import { RoleId } from "../../domain/value-objects/role-id";
import { RoleResponse } from "../dtos/responses/role.response";

interface UseCase {
    execute( roleId: string ): Promise<RoleResponse>
}

export class FindOneRoleByIdUseCase implements UseCase {

    constructor(
        private readonly roleRepositoryPort: RoleRepositoryPort,
    ){}

    async execute(roleId: string): Promise<RoleResponse> {
        const role = await this.roleRepositoryPort.findOneById( new RoleId(roleId) );

        if( !role ) throw ManagerError.notFound("Rol no existe");

        return role.mapToPrimitive();
    }
}
