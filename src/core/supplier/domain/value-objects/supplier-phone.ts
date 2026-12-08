import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class SupplierPhone {
    public value: string;

    constructor(
        value: string
    ){
        this.value = typeof value === "string" ? value.trim() : value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Telefono del proveedor es requerido");
        if( typeof this.value !== "string" ) throw ManagerError.badRequest("Telefono del proveedor debe ser un texto");
        if( !/^\+?[0-9\s-]{7,20}$/.test(this.value) ) throw ManagerError.badRequest("Telefono del proveedor no valido");
    }
}
