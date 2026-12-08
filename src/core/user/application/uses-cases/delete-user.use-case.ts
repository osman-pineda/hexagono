import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { UserRepositoryPort } from "../../domain/ports/output/user-repository.port";
import { UserId } from "../../domain/value-objects/user-id";


interface UseCase {
    execute(  userId: string  ): Promise<void>
}

export class DeleteUserUseCase implements UseCase {
    
    constructor(
        private readonly userRepositoryPort: UserRepositoryPort
    ){}

    async execute(userId: string): Promise<void> {
        const id = new UserId(userId);

        const user = await this.userRepositoryPort.findOneById(id);
        if( !user ) throw ManagerError.notFound("Usuario no existe");

        return this.userRepositoryPort.delete(id)
    }
}

