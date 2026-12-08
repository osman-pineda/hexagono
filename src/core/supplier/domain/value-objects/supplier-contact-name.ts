import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class SupplierContactName {
    public value: string;

    constructor(
        value: string
    ){
        this.value = typeof value === "string" ? value.trim() : value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Nombre de contacto del proveedor es requerido");
        if( typeof this.value !== "string" ) throw ManagerError.badRequest("Nombre de contacto debe ser un texto");
        if( this.value.length < 3 ) throw ManagerError.badRequest("Nombre de contacto es muy corto");
        if( this.value.length > 100 ) throw ManagerError.badRequest("Nombre de contacto es muy largo");
    }
}
