import { MongoConfig } from "./common/infrastructure/config/mongo.config";
import { BcryptPasswordHasherAdapter } from "./common/infrastructure/adapters/output/security/bcrypt-password-hasher.adapter";
import { JwtGenerateAdapter } from "./common/infrastructure/adapters/output/security/jwt-generate.adapter";
import { FactoryRoute } from "./factory-route";
import { AppServer } from "./server";
import { HttpErrorHandler } from "./common/infrastructure/adapters/input/handlers/http-error.handler";
import { envConfig } from "./common/infrastructure/config/env.config";

import { InMemoryUserRepository } from "./core/user/infrastructure/adapters/output/persistence/in-memory/in-memory-user.repository";
import { MongoUserRepository } from "./core/user/infrastructure/adapters/output/persistence/mongo/mongo-user.repository";
import { CreateUserUseCase } from "./core/user/application/uses-cases/create-user.use-case";
import { UpdateUserUseCase } from "./core/user/application/uses-cases/update-user.use-case";
import { DeleteUserUseCase } from "./core/user/application/uses-cases/delete-user.use-case";
import { FinOneUserByIdUseCase } from "./core/user/application/uses-cases/find-one-user-by-id.use-case";
import { FindOneUserByEmailUseCase } from "./core/user/application/uses-cases/find-one-user-by-email.use-case";
import { FindAllUsersUseCase } from "./core/user/application/uses-cases/find-all-users.use-case";
import { AssignRolesToUserUseCase } from "./core/user/application/uses-cases/assign-roles-to-user.use-case";
import { RemoveRoleFromUserUseCase } from "./core/user/application/uses-cases/remove-role-from-user.use-case";
import { FindUserPermissionsUseCase } from "./core/user/application/uses-cases/find-user-permissions.use-case";
import { UserController } from "./core/user/infrastructure/adapters/input/controllers/user.controller";
import { UserRoute } from "./core/user/infrastructure/adapters/input/routes/user.route";

import { SignInUseCase } from "./core/auth/application/use-cases/sign-in.use-case";
import { SignUpUseCase } from "./core/auth/application/use-cases/sign-up.use-case";
import { AuthController } from "./core/auth/infrastructure/adapters/input/controllers/auth.controller";
import { AuthRoute } from "./core/auth/infrastructure/adapters/input/routes/auth.route";

import { MongoPermissionRepository } from "./core/permission/infrastructure/adapters/output/persistence/mongo/mongo-permission.repository";
import { CreatePermissionUseCase } from "./core/permission/application/use-cases/create-permission.use-case";
import { UpdatePermissionUseCase } from "./core/permission/application/use-cases/update-permission.use-case";
import { DeletePermissionUseCase } from "./core/permission/application/use-cases/delete-permission.use-case";
import { FindOnePermissionByIdUseCase } from "./core/permission/application/use-cases/find-one-permission-by-id.use-case";
import { FindAllPermissionsUseCase } from "./core/permission/application/use-cases/find-all-permissions.use-case";
import { PermissionController } from "./core/permission/infrastructure/adapters/input/controllers/permission.controller";
import { PermissionRoute } from "./core/permission/infrastructure/adapters/input/routes/permission.route";

import { MongoRoleRepository } from "./core/role/infrastructure/adapters/output/persistence/mongo/mongo-role.repository";
import { CreateRoleUseCase } from "./core/role/application/use-cases/create-role.use-case";
import { UpdateRoleUseCase } from "./core/role/application/use-cases/update-role.use-case";
import { DeleteRoleUseCase } from "./core/role/application/use-cases/delete-role.use-case";
import { FindOneRoleByIdUseCase } from "./core/role/application/use-cases/find-one-role-by-id.use-case";
import { FindAllRolesUseCase } from "./core/role/application/use-cases/find-all-roles.use-case";
import { AssignPermissionsToRoleUseCase } from "./core/role/application/use-cases/assign-permissions-to-role.use-case";
import { RemovePermissionFromRoleUseCase } from "./core/role/application/use-cases/remove-permission-from-role.use-case";
import { RoleController } from "./core/role/infrastructure/adapters/input/controllers/role.controller";
import { RoleRoute } from "./core/role/infrastructure/adapters/input/routes/role.route";

import { InMemoryCustomerRepository } from "./core/customer/infrastructure/adapters/output/persistence/in-memory/in-memory-customer.repository";
import { MongoCustomerRepository } from "./core/customer/infrastructure/adapters/output/persistence/mongo/mongo-customer.repository";
import { CreateCustomerUseCase } from "./core/customer/application/use-cases/create-customer.use-case";
import { UpdateCustomerUseCase } from "./core/customer/application/use-cases/update-customer.use-case";
import { DeleteCustomerUseCase } from "./core/customer/application/use-cases/delete-customer.use-case";
import { FindOneCustomerByIdUseCase } from "./core/customer/application/use-cases/find-one-customer-by-id.use-case";
import { FindAllCustomersUseCase } from "./core/customer/application/use-cases/find-all-customers.use-case";
import { CustomerController } from "./core/customer/infrastructure/adapters/input/controllers/customer.controller";
import { CustomerRoute } from "./core/customer/infrastructure/adapters/input/routes/customer.route";

import { InMemorySupplierRepository } from "./core/supplier/infrastructure/adapters/output/persistence/in-memory/in-memory-supplier.repository";
import { MongoSupplierRepository } from "./core/supplier/infrastructure/adapters/output/persistence/mongo/mongo-supplier.repository";
import { CreateSupplierUseCase } from "./core/supplier/application/use-cases/create-supplier.use-case";
import { UpdateSupplierUseCase } from "./core/supplier/application/use-cases/update-supplier.use-case";
import { DeleteSupplierUseCase } from "./core/supplier/application/use-cases/delete-supplier.use-case";
import { FindOneSupplierByIdUseCase } from "./core/supplier/application/use-cases/find-one-supplier-by-id.use-case";
import { FindAllSuppliersUseCase } from "./core/supplier/application/use-cases/find-all-suppliers.use-case";
import { SupplierController } from "./core/supplier/infrastructure/adapters/input/controllers/supplier.controller";
import { SupplierRoute } from "./core/supplier/infrastructure/adapters/input/routes/supplier.route";

import { InMemoryEmployeeRepository } from "./core/employee/infrastructure/adapters/output/persistence/in-memory/in-memory-employee.repository";
import { MongoEmployeeRepository } from "./core/employee/infrastructure/adapters/output/persistence/mongo/mongo-employee.repository";
import { CreateEmployeeUseCase } from "./core/employee/application/use-cases/create-employee.use-case";
import { UpdateEmployeeUseCase } from "./core/employee/application/use-cases/update-employee.use-case";
import { DeleteEmployeeUseCase } from "./core/employee/application/use-cases/delete-employee.use-case";
import { FindOneEmployeeByIdUseCase } from "./core/employee/application/use-cases/find-one-employee-by-id.use-case";
import { FindAllEmployeesUseCase } from "./core/employee/application/use-cases/find-all-employees.use-case";
import { EmployeeController } from "./core/employee/infrastructure/adapters/input/controllers/employee.controller";
import { EmployeeRoute } from "./core/employee/infrastructure/adapters/input/routes/employee.route";

const httpErrorHandler = new HttpErrorHandler();

const inMemoryUserRepository = new InMemoryUserRepository()
const mongoUserRepository = new MongoUserRepository()
const mongoPermissionRepository = new MongoPermissionRepository();
const mongoRoleRepository = new MongoRoleRepository();
const inMemoryCustomerRepository = new InMemoryCustomerRepository();
const mongoCustomerRepository = new MongoCustomerRepository();
const inMemorySupplierRepository = new InMemorySupplierRepository();
const mongoSupplierRepository = new MongoSupplierRepository();
const inMemoryEmployeeRepository = new InMemoryEmployeeRepository();
const mongoEmployeeRepository = new MongoEmployeeRepository();

const bcryptPasswordHasherAdapter = new BcryptPasswordHasherAdapter(envConfig.saltRound);
const jwtGenerateAdapter = new JwtGenerateAdapter(envConfig.jwtSecret);

const createUserUseCase = new CreateUserUseCase(mongoUserRepository, bcryptPasswordHasherAdapter, mongoRoleRepository);
const updateUserUseCase = new UpdateUserUseCase(mongoUserRepository, bcryptPasswordHasherAdapter);
const deleteUserUseCase = new DeleteUserUseCase(mongoUserRepository);
const findOneUserByIdUseCase = new FinOneUserByIdUseCase(mongoUserRepository);
const findOneUserByEmailUseCase = new FindOneUserByEmailUseCase(mongoUserRepository);
const findAllUsersUseCase = new FindAllUsersUseCase(mongoUserRepository);
const assignRolesToUserUseCase = new AssignRolesToUserUseCase(mongoUserRepository, mongoRoleRepository);
const removeRoleFromUserUseCase = new RemoveRoleFromUserUseCase(mongoUserRepository);
const findUserPermissionsUseCase = new FindUserPermissionsUseCase(mongoUserRepository, mongoRoleRepository, mongoPermissionRepository);

const signInUseCase = new SignInUseCase(mongoUserRepository, bcryptPasswordHasherAdapter, jwtGenerateAdapter)
const signUpUseCase = new SignUpUseCase(mongoUserRepository, bcryptPasswordHasherAdapter, mongoRoleRepository)

const createPermissionUseCase = new CreatePermissionUseCase(mongoPermissionRepository);
const updatePermissionUseCase = new UpdatePermissionUseCase(mongoPermissionRepository);
const deletePermissionUseCase = new DeletePermissionUseCase(mongoPermissionRepository);
const findOnePermissionByIdUseCase = new FindOnePermissionByIdUseCase(mongoPermissionRepository);
const findAllPermissionsUseCase = new FindAllPermissionsUseCase(mongoPermissionRepository);

const createRoleUseCase = new CreateRoleUseCase(mongoRoleRepository, mongoPermissionRepository);
const updateRoleUseCase = new UpdateRoleUseCase(mongoRoleRepository, mongoPermissionRepository);
const deleteRoleUseCase = new DeleteRoleUseCase(mongoRoleRepository);
const findOneRoleByIdUseCase = new FindOneRoleByIdUseCase(mongoRoleRepository);
const findAllRolesUseCase = new FindAllRolesUseCase(mongoRoleRepository);
const assignPermissionsToRoleUseCase = new AssignPermissionsToRoleUseCase(mongoRoleRepository, mongoPermissionRepository);
const removePermissionFromRoleUseCase = new RemovePermissionFromRoleUseCase(mongoRoleRepository);

const createCustomerUseCase = new CreateCustomerUseCase(mongoCustomerRepository);
const updateCustomerUseCase = new UpdateCustomerUseCase(mongoCustomerRepository);
const deleteCustomerUseCase = new DeleteCustomerUseCase(mongoCustomerRepository);
const findOneCustomerByIdUseCase = new FindOneCustomerByIdUseCase(mongoCustomerRepository);
const findAllCustomersUseCase = new FindAllCustomersUseCase(mongoCustomerRepository);

const createSupplierUseCase = new CreateSupplierUseCase(mongoSupplierRepository);
const updateSupplierUseCase = new UpdateSupplierUseCase(mongoSupplierRepository);
const deleteSupplierUseCase = new DeleteSupplierUseCase(mongoSupplierRepository);
const findOneSupplierByIdUseCase = new FindOneSupplierByIdUseCase(mongoSupplierRepository);
const findAllSuppliersUseCase = new FindAllSuppliersUseCase(mongoSupplierRepository);

const createEmployeeUseCase = new CreateEmployeeUseCase(mongoEmployeeRepository);
const updateEmployeeUseCase = new UpdateEmployeeUseCase(mongoEmployeeRepository);
const deleteEmployeeUseCase = new DeleteEmployeeUseCase(mongoEmployeeRepository);
const findOneEmployeeByIdUseCase = new FindOneEmployeeByIdUseCase(mongoEmployeeRepository);
const findAllEmployeesUseCase = new FindAllEmployeesUseCase(mongoEmployeeRepository);

const userController = new UserController(
    createUserUseCase,
    updateUserUseCase,
    deleteUserUseCase,
    findOneUserByIdUseCase,
    findOneUserByEmailUseCase,
    findAllUsersUseCase,
    assignRolesToUserUseCase,
    removeRoleFromUserUseCase,
    findUserPermissionsUseCase,
    httpErrorHandler
)
const authController = new AuthController(
    signInUseCase,
    signUpUseCase,
    httpErrorHandler
)
const permissionController = new PermissionController(
    createPermissionUseCase,
    updatePermissionUseCase,
    deletePermissionUseCase,
    findOnePermissionByIdUseCase,
    findAllPermissionsUseCase,
    httpErrorHandler
)
const roleController = new RoleController(
    createRoleUseCase,
    updateRoleUseCase,
    deleteRoleUseCase,
    findOneRoleByIdUseCase,
    findAllRolesUseCase,
    assignPermissionsToRoleUseCase,
    removePermissionFromRoleUseCase,
    httpErrorHandler
)
const customerController = new CustomerController(
    createCustomerUseCase,
    updateCustomerUseCase,
    deleteCustomerUseCase,
    findOneCustomerByIdUseCase,
    findAllCustomersUseCase,
    httpErrorHandler
)
const supplierController = new SupplierController(
    createSupplierUseCase,
    updateSupplierUseCase,
    deleteSupplierUseCase,
    findOneSupplierByIdUseCase,
    findAllSuppliersUseCase,
    httpErrorHandler
)
const employeeController = new EmployeeController(
    createEmployeeUseCase,
    updateEmployeeUseCase,
    deleteEmployeeUseCase,
    findOneEmployeeByIdUseCase,
    findAllEmployeesUseCase,
    httpErrorHandler
)

const userRoute = new UserRoute(userController);
const authRoute = new AuthRoute(authController);
const permissionRoute = new PermissionRoute(permissionController);
const roleRoute = new RoleRoute(roleController);
const customerRoute = new CustomerRoute(customerController);
const supplierRoute = new SupplierRoute(supplierController);
const employeeRoute = new EmployeeRoute(employeeController);

const factory = new FactoryRoute(
    userRoute,
    authRoute,
    permissionRoute,
    roleRoute,
    customerRoute,
    supplierRoute,
    employeeRoute,
);

export const mongoConfig = new MongoConfig({
    uri: envConfig.mongoUri,
    dbName: envConfig.mongoDbName
});

export const server = new AppServer({ port: envConfig.port, router: factory.router });

