import { PaginationCommand } from '../../../../../../../common/domain/commands/pagination.command';
import { RoleId } from '../../../../../../role/domain/value-objects/role-id';
import { CreateUserCommand } from '../../../../../domain/commands/create-user.command';
import { UpdateUserCommand } from '../../../../../domain/commands/update-user.command';
import { UserRepositoryPort } from '../../../../../domain/ports/output/user-repository.port';
import { User } from '../../../../../domain/value-objects/user';
import { UserCreatedAt } from '../../../../../domain/value-objects/user-created-at';
import { UserEmail } from '../../../../../domain/value-objects/user-email';
import { UserId } from '../../../../../domain/value-objects/user-id';
import { UserPassword } from '../../../../../domain/value-objects/user-password';
import { UserName } from '../../../../../domain/value-objects/username';


export class InMemoryUserRepository implements UserRepositoryPort {

    private users: User[] = [
        new User(
            new UserId(("111111").toString()),
            new UserName("ing-reyes"),
            new UserEmail("reyes@google.com"),
            new UserPassword("1234567"),
            new UserCreatedAt(new Date()),
            [],
        )
    ]

    async save(createUserCommand: CreateUserCommand): Promise<void> {
        const { email, username, password, createdAt, roles } = createUserCommand
        const user = new User(
            new UserId((this.users.length + 1).toString().padStart(6, "0")),
            new UserName(username.value),
            new UserEmail(email.value),
            new UserPassword(password.value),
            new UserCreatedAt(createdAt.value),
            roles,
        );

        this.users.push(user);
    }
    async update(updateUserCommand: UpdateUserCommand): Promise<void> {
        const { id, username, email, password } = updateUserCommand;
        const user = this.users.find((u) => u.id.value === id.value);
        if( !user ) return;

        user.username = username;
        user.email = email;
        user.password = password;
    }
    async delete(userId: UserId): Promise<void> {
        this.users = this.users.filter((user) => user.id.value !== userId.value)
    }
    async findOneById(userId: UserId): Promise<User | null> {
        return this.users.find((user) => user.id.value === userId.value) ?? null;
    }
    async findOneByEmail(userEmail: UserEmail): Promise<User | null> {
        return this.users.find((user) => user.email.value === userEmail.value) ?? null;
    }
    async findAll(paginationCommand: PaginationCommand): Promise<User[] | null> {
        const { page, limit } = paginationCommand;
        const start = (page.value - 1) * limit.value;

        return this.users.slice(start, start + limit.value);
    }
    async assignRoles(userId: UserId, roleIds: RoleId[]): Promise<User | null> {
        const user = this.users.find((u) => u.id.value === userId.value);
        if( !user ) return null;

        const current = new Set(user.roles.map((r) => r.value));
        roleIds.forEach((roleId) => { if( !current.has(roleId.value) ) user.roles.push(roleId) });

        return user;
    }
    async removeRole(userId: UserId, roleId: RoleId): Promise<User | null> {
        const user = this.users.find((u) => u.id.value === userId.value);
        if( !user ) return null;

        user.roles = user.roles.filter((r) => r.value !== roleId.value);

        return user;
    }
}

