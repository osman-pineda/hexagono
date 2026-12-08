import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class SupplierRif {
    public value: string;

    constructor(
        value: string
    ){
        this.value = typeof value === "string" ? value.trim().toUpperCase() : value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("RIF del proveedor es requerido");
        if( typeof this.value !== "string" ) throw ManagerError.badRequest("RIF del proveedor debe ser un texto");
        if( !/^[JGVEPC]-?\d{8}-?\d$/.test(this.value) ) throw ManagerError.badRequest("RIF del proveedor no valido (Ej: J-12345678-9)");
    }
}
