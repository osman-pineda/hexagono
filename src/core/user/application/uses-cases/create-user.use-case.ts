import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PasswordHasherPort } from "../../../../common/domain/ports/output/password-hasher.port";
import { getDefaultRoles } from "../../../role/application/helpers/default-role.helper";
import { ensureRolesExist } from "../../../role/application/helpers/ensure-roles-exist.helper";
import { RoleRepositoryPort } from "../../../role/domain/ports/output/role-repository.port";
import { CreateUserCommand } from "../../domain/commands/create-user.command";
import { UserRepositoryPort } from "../../domain/ports/output/user-repository.port";
import { UserCreatedAt } from "../../domain/value-objects/user-created-at";
import { UserEmail } from "../../domain/value-objects/user-email";
import { UserPassword } from "../../domain/value-objects/user-password";
import { UserName } from "../../domain/value-objects/username";
import { CreateUserRequest } from "../dtos/requests/create-user.request";

interface UseCase {
    execute(  createUserRequest: CreateUserRequest  ): Promise<void>
}

export class CreateUserUseCase implements UseCase {
    
    constructor(
        private readonly userRepositoryPort: UserRepositoryPort,
        private readonly passwordHasherPort: PasswordHasherPort,
        private readonly roleRepositoryPort: RoleRepositoryPort,
    ){}

    async execute(createUserRequest: CreateUserRequest): Promise<void> {
        const { username, email, password, createdAt, roles } = createUserRequest;

        new UserPassword(password);

        const userEmail = new UserEmail(email);
        const userExists = await this.userRepositoryPort.findOneByEmail(userEmail);
        if( userExists ) throw ManagerError.conflict("Ya existe un usuario con ese email");

        const roleIds = roles.length > 0
            ? await ensureRolesExist(this.roleRepositoryPort, roles)
            : await getDefaultRoles(this.roleRepositoryPort);

        const passwordHash = await this.passwordHasherPort.hash(password);

        const command = new CreateUserCommand(
            new UserName(username),
            userEmail,
            new UserPassword(passwordHash),
            new UserCreatedAt(createdAt),
            roleIds,
        );
        
        return this.userRepositoryPort.save(command)
    }
}

