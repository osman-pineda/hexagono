export class AssignRolesRequest {

    constructor(
        public userId: string,
        public roles: string[],
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, AssignRolesRequest | undefined] {
        const { userId, roles } = data ?? {};

        if(!userId) return ["Id del usuario es requerido", undefined];
        if(!Array.isArray(roles) || roles.length === 0) return ["Roles debe ser un arreglo de ids con al menos un elemento", undefined];
        if(roles.some((r: unknown) => typeof r !== "string")) return ["Roles debe ser un arreglo de ids", undefined];

        return [undefined, new AssignRolesRequest(userId, roles)]
    }

}
