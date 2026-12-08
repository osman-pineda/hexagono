import { Request, Response } from "express"
import { HttpErrorHandler } from "../../../../../../common/infrastructure/adapters/input/handlers/http-error.handler"
import { PaginationRequest } from "../../../../../../common/application/dtos/requests/pagination.request"
import { CreateSupplierRequest } from "../../../../application/dtos/requests/create-supplier.request"
import { UpdateSupplierRequest } from "../../../../application/dtos/requests/update-supplier.request"
import { CreateSupplierUseCase } from "../../../../application/use-cases/create-supplier.use-case"
import { UpdateSupplierUseCase } from "../../../../application/use-cases/update-supplier.use-case"
import { DeleteSupplierUseCase } from "../../../../application/use-cases/delete-supplier.use-case"
import { FindOneSupplierByIdUseCase } from "../../../../application/use-cases/find-one-supplier-by-id.use-case"
import { FindAllSuppliersUseCase } from "../../../../application/use-cases/find-all-suppliers.use-case"

export class SupplierController {

    constructor(
        private readonly createSupplierUseCase: CreateSupplierUseCase,
        private readonly updateSupplierUseCase: UpdateSupplierUseCase,
        private readonly deleteSupplierUseCase: DeleteSupplierUseCase,
        private readonly findOneSupplierByIdUseCase: FindOneSupplierByIdUseCase,
        private readonly findAllSuppliersUseCase: FindAllSuppliersUseCase,
        private readonly httpErrorHandler: HttpErrorHandler,
    ) { }

    create = (req: Request, res: Response) => {
        const [error, createSupplierRequest] = CreateSupplierRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.createSupplierUseCase.execute(createSupplierRequest!)
            .then((supplier) => res.status(201).json(supplier))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    update = (req: Request, res: Response) => {
        const [error, updateSupplierRequest] = UpdateSupplierRequest.validate({ ...req.body, id: req.params.id })
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.updateSupplierUseCase.execute(updateSupplierRequest!)
            .then((supplier) => res.status(200).json(supplier))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    delete = (req: Request, res: Response) => {

        this.deleteSupplierUseCase.execute(req.params.id as string)
            .then(() => res.status(200).json({ message: "Proveedor eliminado" }))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findOneById = (req: Request, res: Response) => {

        this.findOneSupplierByIdUseCase.execute(req.params.id as string)
            .then((supplier) => res.status(200).json(supplier))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findAll = (req: Request, res: Response) => {
        const [error, paginationRequest] = PaginationRequest.validate(req.query);
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.findAllSuppliersUseCase.execute(paginationRequest!)
            .then((suppliers) => res.status(200).json(suppliers))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }
}
