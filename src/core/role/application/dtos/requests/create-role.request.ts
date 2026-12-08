export class CreateRoleRequest {

    constructor(
        public name: string,
        public description: string,
        public permissions: string[],
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateRoleRequest | undefined] {
        const { name, description = "", permissions = [] } = data ?? {};

        if(!name) return ["Nombre es requerido", undefined];
        if(!Array.isArray(permissions)) return ["Permissions debe ser un arreglo de ids", undefined];
        if(permissions.some((p: unknown) => typeof p !== "string")) return ["Permissions debe ser un arreglo de ids", undefined];

        return [undefined, new CreateRoleRequest(name, description, permissions)]
    }

}
