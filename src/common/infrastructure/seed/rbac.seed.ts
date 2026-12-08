import mongoose from "mongoose";
import { envConfig } from "../config/env.config";
import { MongoConfig } from "../config/mongo.config";
import { PermissionModel } from "../../../core/permission/infrastructure/adapters/output/persistence/mongo/models/permission.model";
import { RoleModel } from "../../../core/role/infrastructure/adapters/output/persistence/mongo/models/role.model";
import { UserModel } from "../../../core/user/infrastructure/adapters/output/persistence/mongo/models/user.model";
import { ADMIN_ROLE, DEFAULT_ROLE } from "../../../core/role/domain/constants/default-roles";

const RESOURCES = ["users", "roles", "permissions", "customers", "suppliers", "employees"] as const;
const ACTIONS = ["create", "read", "update", "delete"] as const;

const ACTION_LABELS: Record<typeof ACTIONS[number], string> = {
    create: "Crear",
    read: "Consultar",
    update: "Actualizar",
    delete: "Eliminar",
};

const RESOURCE_LABELS: Record<typeof RESOURCES[number], string> = {
    users: "usuarios",
    roles: "roles",
    permissions: "permisos",
    customers: "clientes",
    suppliers: "proveedores",
    employees: "empleados",
};

const USER_PERMISSIONS = ["customers:read", "suppliers:read", "employees:read"];

async function seed() {
    await new MongoConfig({ uri: envConfig.mongoUri, dbName: envConfig.mongoDbName }).connect();

    const permissionIds: Record<string, mongoose.Types.ObjectId> = {};
    for (const resource of RESOURCES) {
        for (const action of ACTIONS) {
            const name = `${resource}:${action}`;
            const permission = await PermissionModel.findOneAndUpdate(
                { name },
                { $setOnInsert: { name, description: `${ACTION_LABELS[action]} ${RESOURCE_LABELS[resource]}` } },
                { upsert: true, returnDocument: "after" },
            );
            permissionIds[name] = permission!._id;
        }
    }
    console.log(`Permisos listos: ${Object.keys(permissionIds).length}`);

    const admin = await RoleModel.findOneAndUpdate(
        { name: ADMIN_ROLE },
        {
            $setOnInsert: { name: ADMIN_ROLE, description: "Administrador del sistema" },
            $addToSet: { permissions: { $each: Object.values(permissionIds) } },
        },
        { upsert: true, returnDocument: "after" },
    );

    await RoleModel.findOneAndUpdate(
        { name: DEFAULT_ROLE },
        {
            $setOnInsert: { name: DEFAULT_ROLE, description: "Usuario estandar" },
            $addToSet: { permissions: { $each: USER_PERMISSIONS.map((name) => permissionIds[name]!) } },
        },
        { upsert: true, returnDocument: "after" },
    );
    console.log(`Roles listos: ${ADMIN_ROLE}, ${DEFAULT_ROLE}`);

    const adminEmail = process.argv[2];
    if (adminEmail) {
        const user = await UserModel.findOneAndUpdate(
            { email: adminEmail },
            { $addToSet: { roles: admin!._id } },
            { returnDocument: "after" },
        );
        console.log(user ? `Rol ${ADMIN_ROLE} asignado a ${adminEmail}` : `No existe un usuario con el email ${adminEmail}`);
    }
}

seed()
    .then(() => console.log("Seed RBAC completado"))
    .catch((error) => {
        console.error("Error ejecutando el seed", error);
        process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
