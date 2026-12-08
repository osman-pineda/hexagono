import { Request, Response } from "express"
import { CreateUserUseCase } from "../../../../application/uses-cases/create-user.use-case"
import { CreateUserRequest } from "../../../../application/dtos/requests/create-user.request"
import { UpdateUserRequest } from "../../../../application/dtos/requests/update-user.request"
import { AssignRolesRequest } from "../../../../application/dtos/requests/assign-roles.request"
import { UpdateUserUseCase } from "../../../../application/uses-cases/update-user.use-case"
import { DeleteUserUseCase } from "../../../../application/uses-cases/delete-user.use-case"
import { FinOneUserByIdUseCase } from "../../../../application/uses-cases/find-one-user-by-id.use-case"
import { FindAllUsersUseCase } from "../../../../application/uses-cases/find-all-users.use-case"
import { FindOneUserByEmailUseCase } from "../../../../application/uses-cases/find-one-user-by-email.use-case"
import { AssignRolesToUserUseCase } from "../../../../application/uses-cases/assign-roles-to-user.use-case"
import { RemoveRoleFromUserUseCase } from "../../../../application/uses-cases/remove-role-from-user.use-case"
import { FindUserPermissionsUseCase } from "../../../../application/uses-cases/find-user-permissions.use-case"
import { HttpErrorHandler } from "../../../../../../common/infrastructure/adapters/input/handlers/http-error.handler"
import { PaginationRequest } from "../../../../../../common/application/dtos/requests/pagination.request"

export class UserController {

    constructor(
        private readonly createUserUseCase: CreateUserUseCase,
        private readonly updateUserUseCase: UpdateUserUseCase,
        private readonly deleteUserUseCase: DeleteUserUseCase,
        private readonly findOneUserByIdUseCase: FinOneUserByIdUseCase,
        private readonly findOneUserByEmailUseCase: FindOneUserByEmailUseCase,
        private readonly findAllUsersUseCase: FindAllUsersUseCase,
        private readonly assignRolesToUserUseCase: AssignRolesToUserUseCase,
        private readonly removeRoleFromUserUseCase: RemoveRoleFromUserUseCase,
        private readonly findUserPermissionsUseCase: FindUserPermissionsUseCase,
        private readonly httpErrorHandler: HttpErrorHandler,
    ) { }

    create = (req: Request, res: Response) => {
        const [error, createUserRequest] = CreateUserRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.createUserUseCase.execute(createUserRequest!)
            .then((user) => res.status(201).json(user))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    update = (req: Request, res: Response) => {
        const [error, createUserRequest] = UpdateUserRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.updateUserUseCase.execute(createUserRequest!)
            .then((user) => res.status(200).json(user))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    delete = (req: Request, res: Response) => {

        this.deleteUserUseCase.execute(req.params.id as string)
            .then((user) => res.status(200).json(user))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findOneById = (req: Request, res: Response) => {

        this.findOneUserByIdUseCase.execute(req.params.id as string)
            .then((user) => res.status(200).json(user))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findOneByEmail = (req: Request, res: Response) => {

        this.findOneUserByEmailUseCase.execute(req.params.email as string)
            .then((user) => res.status(200).json(user))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findAllUsers = (req: Request, res: Response) => {

        const [error, paginationRequest] = PaginationRequest.validate(req.query);
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.findAllUsersUseCase.execute(paginationRequest!)
            .then((user) => res.status(200).json(user))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    assignRoles = (req: Request, res: Response) => {
        const [error, assignRolesRequest] = AssignRolesRequest.validate({ ...req.body, userId: req.params.id })
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.assignRolesToUserUseCase.execute(assignRolesRequest!)
            .then((user) => res.status(200).json(user))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    removeRole = (req: Request, res: Response) => {

        this.removeRoleFromUserUseCase.execute(req.params.id as string, req.params.roleId as string)
            .then((user) => res.status(200).json(user))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findPermissions = (req: Request, res: Response) => {

        this.findUserPermissionsUseCase.execute(req.params.id as string)
            .then((permissions) => res.status(200).json(permissions))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }
}

