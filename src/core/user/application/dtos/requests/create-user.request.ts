export class CreateUserRequest {


    constructor(
        public username: string,
        public email: string,
        public password: string,
        public createdAt: Date,
        public roles: string[] = [],
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateUserRequest | undefined] {
        const { username, email, password, createdAt = new Date(), roles = [] } = data;

        if(!username) return ["Username es requerido", undefined];
        if(!email) return ["Email es requerido", undefined];
        if(!password) return ["Password es requerido", undefined];
        if(!Array.isArray(roles)) return ["Roles debe ser un arreglo de ids", undefined];
        if(roles.some((r: unknown) => typeof r !== "string")) return ["Roles debe ser un arreglo de ids", undefined];

        return [undefined, new CreateUserRequest(username, email, password, createdAt, roles)]
    }

}
