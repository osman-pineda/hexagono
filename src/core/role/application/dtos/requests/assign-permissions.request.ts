export class AssignPermissionsRequest {

    constructor(
        public roleId: string,
        public permissions: string[],
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, AssignPermissionsRequest | undefined] {
        const { roleId, permissions } = data ?? {};

        if(!roleId) return ["Id del rol es requerido", undefined];
        if(!Array.isArray(permissions) || permissions.length === 0) return ["Permissions debe ser un arreglo de ids con al menos un elemento", undefined];
        if(permissions.some((p: unknown) => typeof p !== "string")) return ["Permissions debe ser un arreglo de ids", undefined];

        return [undefined, new AssignPermissionsRequest(roleId, permissions)]
    }

}
