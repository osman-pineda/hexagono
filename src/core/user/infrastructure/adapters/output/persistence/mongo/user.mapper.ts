import { RoleId } from "../../../../../../role/domain/value-objects/role-id";
import { User } from "../../../../../domain/value-objects/user";
import { UserCreatedAt } from "../../../../../domain/value-objects/user-created-at";
import { UserEmail } from "../../../../../domain/value-objects/user-email";
import { UserId } from "../../../../../domain/value-objects/user-id";
import { UserPassword } from "../../../../../domain/value-objects/user-password";
import { UserName } from "../../../../../domain/value-objects/username";

export class UserMapper {

    static toDomain( data: {[key: string]: any} ): User{
        const { id, _id ,username, email, password, createdAt, roles = [] } = data;
        return new User(
            new UserId(String(id || _id)),
            new UserName(username),
            new UserEmail(email),
            new UserPassword(password),
            new UserCreatedAt(createdAt),
            (roles as unknown[]).map((role) => new RoleId(String(role))),
        )
    }
}

