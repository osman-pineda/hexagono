import { Router } from "express"
import { CustomerController } from "../controllers/customer.controller";

export class CustomerRoute {
    constructor(
        private readonly customerController: CustomerController
    ) { }

    get router() {
        const router = Router();

        router.post("/", this.customerController.create);
        router.get("/", this.customerController.findAll);
        router.get("/:id", this.customerController.findOneById);
        router.put("/:id", this.customerController.update);
        router.delete("/:id", this.customerController.delete);

        return router;
    }
}
