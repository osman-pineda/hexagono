import { Request, Response } from "express"
import { HttpErrorHandler } from "../../../../../../common/infrastructure/adapters/input/handlers/http-error.handler"
import { PaginationRequest } from "../../../../../../common/application/dtos/requests/pagination.request"
import { CreateCustomerRequest } from "../../../../application/dtos/requests/create-customer.request"
import { UpdateCustomerRequest } from "../../../../application/dtos/requests/update-customer.request"
import { CreateCustomerUseCase } from "../../../../application/use-cases/create-customer.use-case"
import { UpdateCustomerUseCase } from "../../../../application/use-cases/update-customer.use-case"
import { DeleteCustomerUseCase } from "../../../../application/use-cases/delete-customer.use-case"
import { FindOneCustomerByIdUseCase } from "../../../../application/use-cases/find-one-customer-by-id.use-case"
import { FindAllCustomersUseCase } from "../../../../application/use-cases/find-all-customers.use-case"

export class CustomerController {

    constructor(
        private readonly createCustomerUseCase: CreateCustomerUseCase,
        private readonly updateCustomerUseCase: UpdateCustomerUseCase,
        private readonly deleteCustomerUseCase: DeleteCustomerUseCase,
        private readonly findOneCustomerByIdUseCase: FindOneCustomerByIdUseCase,
        private readonly findAllCustomersUseCase: FindAllCustomersUseCase,
        private readonly httpErrorHandler: HttpErrorHandler,
    ) { }

    create = (req: Request, res: Response) => {
        const [error, createCustomerRequest] = CreateCustomerRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.createCustomerUseCase.execute(createCustomerRequest!)
            .then((customer) => res.status(201).json(customer))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    update = (req: Request, res: Response) => {
        const [error, updateCustomerRequest] = UpdateCustomerRequest.validate({ ...req.body, id: req.params.id })
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.updateCustomerUseCase.execute(updateCustomerRequest!)
            .then((customer) => res.status(200).json(customer))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    delete = (req: Request, res: Response) => {

        this.deleteCustomerUseCase.execute(req.params.id as string)
            .then(() => res.status(200).json({ message: "Cliente eliminado" }))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findOneById = (req: Request, res: Response) => {

        this.findOneCustomerByIdUseCase.execute(req.params.id as string)
            .then((customer) => res.status(200).json(customer))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findAll = (req: Request, res: Response) => {
        const [error, paginationRequest] = PaginationRequest.validate(req.query);
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.findAllCustomersUseCase.execute(paginationRequest!)
            .then((customers) => res.status(200).json(customers))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }
}
