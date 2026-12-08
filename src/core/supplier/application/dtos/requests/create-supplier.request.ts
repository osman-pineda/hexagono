export class CreateSupplierRequest {

    constructor(
        public name: string,
        public rif: string,
        public contactName: string,
        public email: string,
        public phone: string,
        public address: string,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateSupplierRequest | undefined] {
        const { name, rif, contactName, email, phone, address } = data ?? {};

        if(!name) return ["Nombre es requerido", undefined];
        if(!rif) return ["RIF es requerido", undefined];
        if(!contactName) return ["Nombre de contacto es requerido", undefined];
        if(!email) return ["Email es requerido", undefined];
        if(!phone) return ["Telefono es requerido", undefined];
        if(!address) return ["Direccion es requerida", undefined];

        return [undefined, new CreateSupplierRequest(name, rif, contactName, email, phone, address)]
    }

}
