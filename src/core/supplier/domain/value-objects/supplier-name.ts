import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class SupplierName {
    public value: string;

    constructor(
        value: string
    ){
        this.value = typeof value === "string" ? value.trim() : value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Nombre del proveedor es requerido");
        if( typeof this.value !== "string" ) throw ManagerError.badRequest("Nombre del proveedor debe ser un texto");
        if( this.value.length < 2 ) throw ManagerError.badRequest("Nombre del proveedor es muy corto");
        if( this.value.length > 150 ) throw ManagerError.badRequest("Nombre del proveedor es muy largo");
    }
}
