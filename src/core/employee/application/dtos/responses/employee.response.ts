export class EmployeeResponse {
    constructor(
        public id: string,
        public firstName: string,
        public lastName: string,
        public document: string,
        public email: string,
        public phone: string,
        public position: string,
        public salary: number,
        public hireDate: Date,
        public createdAt: Date,
    ){}
}
