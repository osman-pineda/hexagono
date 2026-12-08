export class UpdateSupplierRequest {

    constructor(
        public id: string,
        public name: string,
        public rif: string,
        public contactName: string,
        public email: string,
        public phone: string,
        public address: string,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdateSupplierRequest | undefined] {
        const { id, name, rif, contactName, email, phone, address } = data ?? {};

        if(!id) return ["Id es requerido", undefined];
        if(!name) return ["Nombre es requerido", undefined];
        if(!rif) return ["RIF es requerido", undefined];
        if(!contactName) return ["Nombre de contacto es requerido", undefined];
        if(!email) return ["Email es requerido", undefined];
        if(!phone) return ["Telefono es requerido", undefined];
        if(!address) return ["Direccion es requerida", undefined];

        return [undefined, new UpdateSupplierRequest(id, name, rif, contactName, email, phone, address)]
    }

}
