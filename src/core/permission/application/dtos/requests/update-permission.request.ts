export class UpdatePermissionRequest {

    constructor(
        public id: string,
        public name: string,
        public description: string,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdatePermissionRequest | undefined] {
        const { id, name, description = "" } = data ?? {};

        if(!id) return ["Id es requerido", undefined];
        if(!name) return ["Nombre es requerido", undefined];

        return [undefined, new UpdatePermissionRequest(id, name, description)]
    }

}
