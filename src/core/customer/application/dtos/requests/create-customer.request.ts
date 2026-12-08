export class CreateCustomerRequest {

    constructor(
        public name: string,
        public document: string,
        public email: string,
        public phone: string,
        public address: string,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateCustomerRequest | undefined] {
        const { name, document, email, phone, address } = data ?? {};

        if(!name) return ["Nombre es requerido", undefined];
        if(!document) return ["Documento es requerido", undefined];
        if(!email) return ["Email es requerido", undefined];
        if(!phone) return ["Telefono es requerido", undefined];
        if(!address) return ["Direccion es requerida", undefined];

        return [undefined, new CreateCustomerRequest(name, document, email, phone, address)]
    }

}
