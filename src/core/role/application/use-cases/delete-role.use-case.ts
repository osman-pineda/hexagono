import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { RoleRepositoryPort } from "../../domain/ports/output/role-repository.port";
import { RoleId } from "../../domain/value-objects/role-id";

interface UseCase {
    execute( roleId: string ): Promise<void>
}

export class DeleteRoleUseCase implements UseCase {

    constructor(
        private readonly roleRepositoryPort: RoleRepositoryPort,
    ){}

    async execute(roleId: string): Promise<void> {
        const id = new RoleId(roleId);

        const role = await this.roleRepositoryPort.findOneById(id);
        if( !role ) throw ManagerError.notFound("Rol no existe");

        return this.roleRepositoryPort.delete(id);
    }
}
