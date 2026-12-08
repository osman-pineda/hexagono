import { Request, Response } from "express"
import { SignInUseCase } from "../../../../application/use-cases/sign-in.use-case"
import { SignUpUseCase } from "../../../../application/use-cases/sign-up.use-case"
import { SignInRequest } from "../../../../application/dtos/requests/sign-in.request"
import { SignUpRequest } from "../../../../application/dtos/requests/sign-up.request"
import { HttpErrorHandler } from "../../../../../../common/infrastructure/adapters/input/handlers/http-error.handler"

export class AuthController {

    constructor(
        private readonly signInUseCase: SignInUseCase,
        private readonly signUpUseCase: SignUpUseCase,
        private readonly httpErrorHandler: HttpErrorHandler,
    ) { }

    signIn = (req: Request, res: Response) => {
        const [error, signInRequest] = SignInRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.signInUseCase.execute(signInRequest!)
            .then((user) => res.status(200).json(user))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    signUp = (req: Request, res: Response) => {
        const [error, signUpRequest] = SignUpRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.signUpUseCase.execute(signUpRequest!)
            .then((user) => res.status(200).json(user))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }
}

