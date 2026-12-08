export class UpdateCustomerRequest {

    constructor(
        public id: string,
        public name: string,
        public document: string,
        public email: string,
        public phone: string,
        public address: string,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdateCustomerRequest | undefined] {
        const { id, name, document, email, phone, address } = data ?? {};

        if(!id) return ["Id es requerido", undefined];
        if(!name) return ["Nombre es requerido", undefined];
        if(!document) return ["Documento es requerido", undefined];
        if(!email) return ["Email es requerido", undefined];
        if(!phone) return ["Telefono es requerido", undefined];
        if(!address) return ["Direccion es requerida", undefined];

        return [undefined, new UpdateCustomerRequest(id, name, document, email, phone, address)]
    }

}
