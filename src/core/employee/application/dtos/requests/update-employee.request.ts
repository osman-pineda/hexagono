export class UpdateEmployeeRequest {

    constructor(
        public id: string,
        public firstName: string,
        public lastName: string,
        public document: string,
        public email: string,
        public phone: string,
        public position: string,
        public salary: number,
        public hireDate: string,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdateEmployeeRequest | undefined] {
        const { id, firstName, lastName, document, email, phone, position, salary, hireDate } = data ?? {};

        if(!id) return ["Id es requerido", undefined];
        if(!firstName) return ["Nombre es requerido", undefined];
        if(!lastName) return ["Apellido es requerido", undefined];
        if(!document) return ["Documento es requerido", undefined];
        if(!email) return ["Email es requerido", undefined];
        if(!phone) return ["Telefono es requerido", undefined];
        if(!position) return ["Cargo es requerido", undefined];
        if(salary === undefined || salary === null || salary === "") return ["Salario es requerido", undefined];
        if(!hireDate) return ["Fecha de ingreso es requerida", undefined];

        return [undefined, new UpdateEmployeeRequest(id, firstName, lastName, document, email, phone, position, salary, hireDate)]
    }

}
