export class CreatePermissionRequest {

    constructor(
        public name: string,
        public description: string,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreatePermissionRequest | undefined] {
        const { name, description = "" } = data ?? {};

        if(!name) return ["Nombre es requerido", undefined];

        return [undefined, new CreatePermissionRequest(name, description)]
    }

}
