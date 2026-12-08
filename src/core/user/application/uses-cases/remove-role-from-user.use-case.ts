import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { RoleId } from "../../../role/domain/value-objects/role-id";
import { UserRepositoryPort } from "../../domain/ports/output/user-repository.port";
import { UserId } from "../../domain/value-objects/user-id";
import { UserResponse } from "../dtos/responses/user.response";

interface UseCase {
    execute( userId: string, roleId: string ): Promise<UserResponse>
}

export class RemoveRoleFromUserUseCase implements UseCase {

    constructor(
        private readonly userRepositoryPort: UserRepositoryPort,
    ){}

    async execute(userId: string, roleId: string): Promise<UserResponse> {
        const id = new UserId(userId);
        const role = new RoleId(roleId);

        const userExists = await this.userRepositoryPort.findOneById(id);
        if( !userExists ) throw ManagerError.notFound("Usuario no existe");

        const hasRole = userExists.roles.some((r) => r.value === role.value);
        if( !hasRole ) throw ManagerError.notFound("El usuario no tiene asignado ese rol");

        const user = await this.userRepositoryPort.removeRole(id, role);
        if( !user ) throw ManagerError.notFound("Usuario no existe");

        const { password, ...data } = user.mapToPrimitive();
        return data;
    }
}
