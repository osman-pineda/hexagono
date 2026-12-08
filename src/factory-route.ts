import { Router } from "express"
import { UserRoute } from "./core/user/infrastructure/adapters/input/routes/user.route";
import { AuthRoute } from "./core/auth/infrastructure/adapters/input/routes/auth.route";
import { PermissionRoute } from "./core/permission/infrastructure/adapters/input/routes/permission.route";
import { RoleRoute } from "./core/role/infrastructure/adapters/input/routes/role.route";
import { CustomerRoute } from "./core/customer/infrastructure/adapters/input/routes/customer.route";
import { SupplierRoute } from "./core/supplier/infrastructure/adapters/input/routes/supplier.route";
import { EmployeeRoute } from "./core/employee/infrastructure/adapters/input/routes/employee.route";

export class FactoryRoute {
    constructor(
        private readonly userRoute: UserRoute,
        private readonly authRoute: AuthRoute,
        private readonly permissionRoute: PermissionRoute,
        private readonly roleRoute: RoleRoute,
        private readonly customerRoute: CustomerRoute,
        private readonly supplierRoute: SupplierRoute,
        private readonly employeeRoute: EmployeeRoute,
    ) { }

    get router() {
        const router = Router();

        router.use("/users", this.userRoute.router);
        router.use("/auth", this.authRoute.router);
        router.use("/permissions", this.permissionRoute.router);
        router.use("/roles", this.roleRoute.router);
        router.use("/customers", this.customerRoute.router);
        router.use("/suppliers", this.supplierRoute.router);
        router.use("/employees", this.employeeRoute.router);
        
        return router;
    }
}
