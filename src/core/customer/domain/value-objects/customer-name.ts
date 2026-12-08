import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class CustomerName {
    public value: string;

    constructor(
        value: string
    ){
        this.value = typeof value === "string" ? value.trim() : value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Nombre del cliente es requerido");
        if( typeof this.value !== "string" ) throw ManagerError.badRequest("Nombre del cliente debe ser un texto");
        if( this.value.length < 3 ) throw ManagerError.badRequest("Nombre del cliente es muy corto");
        if( this.value.length > 100 ) throw ManagerError.badRequest("Nombre del cliente es muy largo");
    }
}
