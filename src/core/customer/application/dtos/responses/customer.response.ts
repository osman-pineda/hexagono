export class CustomerResponse {
    constructor(
        public id: string,
        public name: string,
        public document: string,
        public email: string,
        public phone: string,
        public address: string,
        public createdAt: Date,
    ){}
}
