import { Request, Response } from "express"
import { HttpErrorHandler } from "../../../../../../common/infrastructure/adapters/input/handlers/http-error.handler"
import { PaginationRequest } from "../../../../../../common/application/dtos/requests/pagination.request"
import { CreateRoleRequest } from "../../../../application/dtos/requests/create-role.request"
import { UpdateRoleRequest } from "../../../../application/dtos/requests/update-role.request"
import { AssignPermissionsRequest } from "../../../../application/dtos/requests/assign-permissions.request"
import { CreateRoleUseCase } from "../../../../application/use-cases/create-role.use-case"
import { UpdateRoleUseCase } from "../../../../application/use-cases/update-role.use-case"
import { DeleteRoleUseCase } from "../../../../application/use-cases/delete-role.use-case"
import { FindOneRoleByIdUseCase } from "../../../../application/use-cases/find-one-role-by-id.use-case"
import { FindAllRolesUseCase } from "../../../../application/use-cases/find-all-roles.use-case"
import { AssignPermissionsToRoleUseCase } from "../../../../application/use-cases/assign-permissions-to-role.use-case"
import { RemovePermissionFromRoleUseCase } from "../../../../application/use-cases/remove-permission-from-role.use-case"

export class RoleController {

    constructor(
        private readonly createRoleUseCase: CreateRoleUseCase,
        private readonly updateRoleUseCase: UpdateRoleUseCase,
        private readonly deleteRoleUseCase: DeleteRoleUseCase,
        private readonly findOneRoleByIdUseCase: FindOneRoleByIdUseCase,
        private readonly findAllRolesUseCase: FindAllRolesUseCase,
        private readonly assignPermissionsToRoleUseCase: AssignPermissionsToRoleUseCase,
        private readonly removePermissionFromRoleUseCase: RemovePermissionFromRoleUseCase,
        private readonly httpErrorHandler: HttpErrorHandler,
    ) { }

    create = (req: Request, res: Response) => {
        const [error, createRoleRequest] = CreateRoleRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.createRoleUseCase.execute(createRoleRequest!)
            .then((role) => res.status(201).json(role))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    update = (req: Request, res: Response) => {
        const [error, updateRoleRequest] = UpdateRoleRequest.validate({ ...req.body, id: req.params.id })
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.updateRoleUseCase.execute(updateRoleRequest!)
            .then((role) => res.status(200).json(role))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    delete = (req: Request, res: Response) => {

        this.deleteRoleUseCase.execute(req.params.id as string)
            .then(() => res.status(200).json({ message: "Rol eliminado" }))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findOneById = (req: Request, res: Response) => {

        this.findOneRoleByIdUseCase.execute(req.params.id as string)
            .then((role) => res.status(200).json(role))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findAll = (req: Request, res: Response) => {
        const [error, paginationRequest] = PaginationRequest.validate(req.query);
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.findAllRolesUseCase.execute(paginationRequest!)
            .then((roles) => res.status(200).json(roles))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    assignPermissions = (req: Request, res: Response) => {
        const [error, assignPermissionsRequest] = AssignPermissionsRequest.validate({ ...req.body, roleId: req.params.id })
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.assignPermissionsToRoleUseCase.execute(assignPermissionsRequest!)
            .then((role) => res.status(200).json(role))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    removePermission = (req: Request, res: Response) => {

        this.removePermissionFromRoleUseCase.execute(req.params.id as string, req.params.permissionId as string)
            .then((role) => res.status(200).json(role))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }
}
