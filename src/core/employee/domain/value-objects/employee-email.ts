import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class EmployeeEmail {
    public value: string;

    constructor(
        value: string
    ){
        this.value = typeof value === "string" ? value.trim().toLowerCase() : value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Correo del empleado es requerido");
        if( typeof this.value !== "string" ) throw ManagerError.badRequest("Correo del empleado debe ser un texto");
        if( !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value) ) throw ManagerError.badRequest("Correo del empleado no valido");
    }
}
