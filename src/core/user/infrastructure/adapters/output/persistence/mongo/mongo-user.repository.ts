import { isValidObjectId } from "mongoose";
import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { RoleId } from "../../../../../../role/domain/value-objects/role-id";
import { CreateUserCommand } from "../../../../../domain/commands/create-user.command";
import { UpdateUserCommand } from "../../../../../domain/commands/update-user.command";
import { UserRepositoryPort } from "../../../../../domain/ports/output/user-repository.port";
import { User } from "../../../../../domain/value-objects/user";
import { UserEmail } from "../../../../../domain/value-objects/user-email";
import { UserId } from "../../../../../domain/value-objects/user-id";
import { UserModel } from "./models/user.model";
import { UserMapper } from "./user.mapper";

export class MongoUserRepository implements UserRepositoryPort {
    
    async save(createUserCommand: CreateUserCommand): Promise<void> {
        const { email, password, username, roles } = createUserCommand;

        try {
            const user = await UserModel.create({ 
                username: username.value,
                email: email.value,
                password: password.value,
                roles: roles.map((role) => role.value),
            });
    
            await user.save();
        } catch (error) {
            throw error;
        }
    }
    async update(updateUserCommand: UpdateUserCommand): Promise<void> {
        const { id, username, email, password } = updateUserCommand;
        if( !isValidObjectId(id.value) ) return;

        await UserModel.findByIdAndUpdate(id.value, {
            username: username.value,
            email: email.value,
            password: password.value,
        });
    }
    async delete(userId: UserId): Promise<void> {
        if( !isValidObjectId(userId.value) ) return;

        await UserModel.findByIdAndDelete(userId.value);
    }
    async findOneById(userId: UserId): Promise<User | null> {
        try {
            if( !isValidObjectId(userId.value) ) return null;

            const user = await UserModel.findById(userId.value);
            
            if( !user )return null;

            return UserMapper.toDomain(user);
        } catch (error) {
            throw error;
        }
    }
    async findOneByEmail(userEmail: UserEmail): Promise<User | null> {
        try {
            const user = await UserModel.findOne({email: userEmail.value});
            
            if( !user ) return null;

            return UserMapper.toDomain(user);
        } catch (error) {
            throw error;
        }
    }
    async findAll(paginationCommand: PaginationCommand): Promise<User[] | null> {
        const { page, limit } = paginationCommand;

        const users = await UserModel.find()
            .skip( (page.value - 1) * limit.value )
            .limit( limit.value );

        return  users.map((user)=>UserMapper.toDomain(user));
    }

    async assignRoles(userId: UserId, roleIds: RoleId[]): Promise<User | null> {
        if( !isValidObjectId(userId.value) ) return null;

        const user = await UserModel.findByIdAndUpdate(
            userId.value,
            { $addToSet: { roles: { $each: roleIds.map((role) => role.value) } } },
            { returnDocument: "after" },
        );

        if( !user ) return null;

        return UserMapper.toDomain(user);
    }
    async removeRole(userId: UserId, roleId: RoleId): Promise<User | null> {
        if( !isValidObjectId(userId.value) ) return null;

        const user = await UserModel.findByIdAndUpdate(
            userId.value,
            { $pull: { roles: roleId.value } },
            { returnDocument: "after" },
        );

        if( !user ) return null;

        return UserMapper.toDomain(user);
    }
}
