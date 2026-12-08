import { UserRepositoryPort } from '../../../user/domain/ports/output/user-repository.port';
import { UserEmail } from "../../../user/domain/value-objects/user-email";
import { SignUpRequest } from "../dtos/requests/sign-up.request";
import { CreateUserCommand } from "../../../user/domain/commands/create-user.command";
import { UserName } from "../../../user/domain/value-objects/username";
import { UserPassword } from "../../../user/domain/value-objects/user-password";
import { UserCreatedAt } from "../../../user/domain/value-objects/user-created-at";
import { PasswordHasherPort } from '../../../../common/domain/ports/output/password-hasher.port';
import { ManagerError } from '../../../../common/domain/errors/manager.error';
import { RoleRepositoryPort } from '../../../role/domain/ports/output/role-repository.port';
import { getDefaultRoles } from '../../../role/application/helpers/default-role.helper';

interface UseCase {
    execute( signUpRequest: SignUpRequest ): Promise<void>
}

export class SignUpUseCase implements UseCase {
    constructor(
        private readonly userRepositoryPort: UserRepositoryPort,
        private readonly passwordHasherPort: PasswordHasherPort,
        private readonly roleRepositoryPort: RoleRepositoryPort,
    ){}
    
    async execute(signUpRequest: SignUpRequest): Promise<void> {
        const { email, password, username } = signUpRequest;

        new UserPassword(password);

        const userEmail = new UserEmail(email);
        const userExists = await this.userRepositoryPort.findOneByEmail(userEmail);
        if( userExists ) throw ManagerError.conflict("Ya existe un usuario con ese email");

        const passwordHash = await this.passwordHasherPort.hash(password);

        const roles = await getDefaultRoles(this.roleRepositoryPort);

        const command = new CreateUserCommand(
            new UserName(username),
            userEmail,
            new UserPassword(passwordHash),
            new UserCreatedAt(new Date()),
            roles,
        )

        return await this.userRepositoryPort.save(command);
    }
}
