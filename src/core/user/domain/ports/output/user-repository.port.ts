import { CreateUserCommand } from "../../commands/create-user.command";
import { UpdateUserCommand } from "../../commands/update-user.command";
import { UserId } from "../../value-objects/user-id";
import { User } from '../../value-objects/user';
import { UserEmail } from "../../value-objects/user-email";
import { PaginationCommand } from "../../../../../common/domain/commands/pagination.command";
import { RoleId } from "../../../../role/domain/value-objects/role-id";

export abstract class UserRepositoryPort {

    abstract save( createUserCommand: CreateUserCommand ): Promise<void>;
    abstract update( updateUserCommand: UpdateUserCommand ): Promise<void>;
    abstract delete( userId: UserId ): Promise<void>;
    abstract findOneById( userId: UserId ): Promise<User | null>;
    abstract findOneByEmail( userEmail: UserEmail ): Promise<User | null>;
    abstract findAll( paginationCommand: PaginationCommand ): Promise<User[] | null>;

    abstract assignRoles( userId: UserId, roleIds: RoleId[] ): Promise<User | null>;
    abstract removeRole( userId: UserId, roleId: RoleId ): Promise<User | null>;

}
