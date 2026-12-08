import { Router } from "express"
import { PermissionController } from "../controllers/permission.controller";

export class PermissionRoute {
    constructor(
        private readonly permissionController: PermissionController
    ) { }

    get router() {
        const router = Router();

        router.post("/", this.permissionController.create);
        router.get("/", this.permissionController.findAll);
        router.get("/:id", this.permissionController.findOneById);
        router.put("/:id", this.permissionController.update);
        router.delete("/:id", this.permissionController.delete);

        return router;
    }
}
