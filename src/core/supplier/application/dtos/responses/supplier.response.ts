export class SupplierResponse {
    constructor(
        public id: string,
        public name: string,
        public rif: string,
        public contactName: string,
        public email: string,
        public phone: string,
        public address: string,
        public createdAt: Date,
    ){}
}
