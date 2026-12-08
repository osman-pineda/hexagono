import { Router } from "express"
import { EmployeeController } from "../controllers/employee.controller";

export class EmployeeRoute {
    constructor(
        private readonly employeeController: EmployeeController
    ) { }

    get router() {
        const router = Router();

        router.post("/", this.employeeController.create);
        router.get("/", this.employeeController.findAll);
        router.get("/:id", this.employeeController.findOneById);
        router.put("/:id", this.employeeController.update);
        router.delete("/:id", this.employeeController.delete);

        return router;
    }
}
