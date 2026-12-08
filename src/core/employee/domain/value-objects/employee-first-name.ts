import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class EmployeeFirstName {
    public value: string;

    constructor(
        value: string
    ){
        this.value = typeof value === "string" ? value.trim() : value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Nombre del empleado es requerido");
        if( typeof this.value !== "string" ) throw ManagerError.badRequest("Nombre del empleado debe ser un texto");
        if( this.value.length < 2 ) throw ManagerError.badRequest("Nombre del empleado es muy corto");
        if( this.value.length > 50 ) throw ManagerError.badRequest("Nombre del empleado es muy largo");
    }
}
