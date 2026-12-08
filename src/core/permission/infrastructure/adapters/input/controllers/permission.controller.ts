import { Request, Response } from "express"
import { HttpErrorHandler } from "../../../../../../common/infrastructure/adapters/input/handlers/http-error.handler"
import { PaginationRequest } from "../../../../../../common/application/dtos/requests/pagination.request"
import { CreatePermissionRequest } from "../../../../application/dtos/requests/create-permission.request"
import { UpdatePermissionRequest } from "../../../../application/dtos/requests/update-permission.request"
import { CreatePermissionUseCase } from "../../../../application/use-cases/create-permission.use-case"
import { UpdatePermissionUseCase } from "../../../../application/use-cases/update-permission.use-case"
import { DeletePermissionUseCase } from "../../../../application/use-cases/delete-permission.use-case"
import { FindOnePermissionByIdUseCase } from "../../../../application/use-cases/find-one-permission-by-id.use-case"
import { FindAllPermissionsUseCase } from "../../../../application/use-cases/find-all-permissions.use-case"

export class PermissionController {

    constructor(
        private readonly createPermissionUseCase: CreatePermissionUseCase,
        private readonly updatePermissionUseCase: UpdatePermissionUseCase,
        private readonly deletePermissionUseCase: DeletePermissionUseCase,
        private readonly findOnePermissionByIdUseCase: FindOnePermissionByIdUseCase,
        private readonly findAllPermissionsUseCase: FindAllPermissionsUseCase,
        private readonly httpErrorHandler: HttpErrorHandler,
    ) { }

    create = (req: Request, res: Response) => {
        const [error, createPermissionRequest] = CreatePermissionRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.createPermissionUseCase.execute(createPermissionRequest!)
            .then((permission) => res.status(201).json(permission))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    update = (req: Request, res: Response) => {
        const [error, updatePermissionRequest] = UpdatePermissionRequest.validate({ ...req.body, id: req.params.id })
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.updatePermissionUseCase.execute(updatePermissionRequest!)
            .then((permission) => res.status(200).json(permission))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    delete = (req: Request, res: Response) => {

        this.deletePermissionUseCase.execute(req.params.id as string)
            .then(() => res.status(200).json({ message: "Permiso eliminado" }))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findOneById = (req: Request, res: Response) => {

        this.findOnePermissionByIdUseCase.execute(req.params.id as string)
            .then((permission) => res.status(200).json(permission))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findAll = (req: Request, res: Response) => {
        const [error, paginationRequest] = PaginationRequest.validate(req.query);
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.findAllPermissionsUseCase.execute(paginationRequest!)
            .then((permissions) => res.status(200).json(permissions))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }
}
