import { SignInRequest } from "../dtos/requests/sign-in.request";
import { AuthUser } from "./../dtos/responses/auth-user.response";
import { UserRepositoryPort } from '../../../user/domain/ports/output/user-repository.port';
import { UserEmail } from "../../../user/domain/value-objects/user-email";
import { PasswordHasherPort } from "../../../../common/domain/ports/output/password-hasher.port";
import { JwtGeneratePort } from "../../../../common/domain/ports/output/jwt-generate.port";
import { ManagerError } from "../../../../common/domain/errors/manager.error";

interface UseCase {
    execute( signInRequest: SignInRequest ): Promise<AuthUser>
}

export class SignInUseCase implements UseCase {
    constructor(
        private readonly userRepositoryPort: UserRepositoryPort,
        private readonly passwordHasherPort: PasswordHasherPort,
        private readonly jwtGeneratePort: JwtGeneratePort,
    ){}
    
    async execute(signInRequest: SignInRequest): Promise<AuthUser> {
        const { email, password } = signInRequest;

        const user = await this.userRepositoryPort.findOneByEmail( new UserEmail(email) );
        if(user == null) throw ManagerError.badRequest("Credenciales no validas");

        const isMatch = await this.passwordHasherPort.compare(password,  user.password.value);

        if( !isMatch ) throw ManagerError.badRequest("Credenciales no validas");

        const { password: passwordHash, ...data } = user.mapToPrimitive();

        const token = await this.jwtGeneratePort.sign({ id: data.id, email: data.email, roles: data.roles });
        if(token === null) throw ManagerError.internalServerError("Error Inesperado, revise los logs");

        return {
            user: data,
            token
        }
    }
}
