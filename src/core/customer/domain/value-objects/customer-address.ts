import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class CustomerAddress {
    public value: string;

    constructor(
        value: string
    ){
        this.value = typeof value === "string" ? value.trim() : value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Direccion del cliente es requerida");
        if( typeof this.value !== "string" ) throw ManagerError.badRequest("Direccion del cliente debe ser un texto");
        if( this.value.length < 5 ) throw ManagerError.badRequest("Direccion del cliente es muy corta");
        if( this.value.length > 255 ) throw ManagerError.badRequest("Direccion del cliente es muy larga");
    }
}
