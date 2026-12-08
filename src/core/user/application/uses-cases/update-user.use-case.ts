import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PasswordHasherPort } from "../../../../common/domain/ports/output/password-hasher.port";
import { UpdateUserCommand } from "../../domain/commands/update-user.command";
import { UserRepositoryPort } from "../../domain/ports/output/user-repository.port";
import { UserCreatedAt } from "../../domain/value-objects/user-created-at";
import { UserEmail } from "../../domain/value-objects/user-email";
import { UserId } from "../../domain/value-objects/user-id";
import { UserPassword } from "../../domain/value-objects/user-password";
import { UserName } from "../../domain/value-objects/username";
import { UpdateUserRequest } from '../dtos/requests/update-user.request';

interface UseCase {
    execute(  updateUserRequest: UpdateUserRequest  ): Promise<void>
}

export class UpdateUserUseCase implements UseCase {
    
    constructor(
        private readonly userRepositoryPort: UserRepositoryPort,
        private readonly passwordHasherPort: PasswordHasherPort,
    ){}

    async execute(updateUserRequest: UpdateUserRequest): Promise<void> {
        const { id, username, email, password } = updateUserRequest;

        const userId = new UserId(id);
        const userEmail = new UserEmail(email);
        new UserPassword(password);

        const user = await this.userRepositoryPort.findOneById(userId);
        if( !user ) throw ManagerError.notFound("Usuario no existe");

        const userByEmail = await this.userRepositoryPort.findOneByEmail(userEmail);
        if( userByEmail && userByEmail.id.value !== userId.value ) throw ManagerError.conflict("Ya existe un usuario con ese email");

        const passwordHash = await this.passwordHasherPort.hash(password);
        
        const command = new UpdateUserCommand(
            userId,
            new UserName(username),
            userEmail,
            new UserPassword(passwordHash),
            new UserCreatedAt(user.createdAt.value)
        );
        
        return this.userRepositoryPort.update(command)
    }
}

