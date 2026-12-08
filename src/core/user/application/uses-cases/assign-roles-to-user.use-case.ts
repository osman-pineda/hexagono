import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { ensureRolesExist } from "../../../role/application/helpers/ensure-roles-exist.helper";
import { RoleRepositoryPort } from "../../../role/domain/ports/output/role-repository.port";
import { UserRepositoryPort } from "../../domain/ports/output/user-repository.port";
import { UserId } from "../../domain/value-objects/user-id";
import { AssignRolesRequest } from "../dtos/requests/assign-roles.request";
import { UserResponse } from "../dtos/responses/user.response";

interface UseCase {
    execute( assignRolesRequest: AssignRolesRequest ): Promise<UserResponse>
}

export class AssignRolesToUserUseCase implements UseCase {

    constructor(
        private readonly userRepositoryPort: UserRepositoryPort,
        private readonly roleRepositoryPort: RoleRepositoryPort,
    ){}

    async execute(assignRolesRequest: AssignRolesRequest): Promise<UserResponse> {
        const { userId, roles } = assignRolesRequest;

        const id = new UserId(userId);

        const userExists = await this.userRepositoryPort.findOneById(id);
        if( !userExists ) throw ManagerError.notFound("Usuario no existe");

        const roleIds = await ensureRolesExist(this.roleRepositoryPort, roles);

        const user = await this.userRepositoryPort.assignRoles(id, roleIds);
        if( !user ) throw ManagerError.notFound("Usuario no existe");

        const { password, ...data } = user.mapToPrimitive();
        return data;
    }
}
