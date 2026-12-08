import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class EmployeeDocument {
    public value: string;

    constructor(
        value: string
    ){
        this.value = typeof value === "string" ? value.trim().toUpperCase() : value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Documento del empleado es requerido");
        if( typeof this.value !== "string" ) throw ManagerError.badRequest("Documento del empleado debe ser un texto");
        if( !/^[A-Z0-9-]{5,20}$/.test(this.value) ) throw ManagerError.badRequest("Documento del empleado no valido");
    }
}
