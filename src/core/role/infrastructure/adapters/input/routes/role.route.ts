import { Router } from "express"
import { RoleController } from "../controllers/role.controller";

export class RoleRoute {
    constructor(
        private readonly roleController: RoleController
    ) { }

    get router() {
        const router = Router();

        router.post("/", this.roleController.create);
        router.get("/", this.roleController.findAll);
        router.get("/:id", this.roleController.findOneById);
        router.put("/:id", this.roleController.update);
        router.delete("/:id", this.roleController.delete);

        router.post("/:id/permissions", this.roleController.assignPermissions);
        router.delete("/:id/permissions/:permissionId", this.roleController.removePermission);

        return router;
    }
}
