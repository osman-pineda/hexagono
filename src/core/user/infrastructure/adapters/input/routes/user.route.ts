import { Router } from "express"
import { UserController } from "../controllers/user.controller";

export class UserRoute {
    constructor(
        private readonly userController: UserController
    ) { }

    get router() {
        const router = Router();

        router.post("/", this.userController.create);
        router.put("/", this.userController.update);
        router.get("/", this.userController.findAllUsers);
        router.get("/email/:email", this.userController.findOneByEmail);
        router.get("/:id", this.userController.findOneById);
        router.delete("/:id", this.userController.delete);

        router.get("/:id/permissions", this.userController.findPermissions);
        router.post("/:id/roles", this.userController.assignRoles);
        router.delete("/:id/roles/:roleId", this.userController.removeRole);

        return router;
    }
}
