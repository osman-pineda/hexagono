export class UpdateRoleRequest {

    constructor(
        public id: string,
        public name: string,
        public description: string,
        public permissions: string[],
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdateRoleRequest | undefined] {
        const { id, name, description = "", permissions = [] } = data ?? {};

        if(!id) return ["Id es requerido", undefined];
        if(!name) return ["Nombre es requerido", undefined];
        if(!Array.isArray(permissions)) return ["Permissions debe ser un arreglo de ids", undefined];
        if(permissions.some((p: unknown) => typeof p !== "string")) return ["Permissions debe ser un arreglo de ids", undefined];

        return [undefined, new UpdateRoleRequest(id, name, description, permissions)]
    }

}
