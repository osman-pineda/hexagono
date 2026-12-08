import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class SupplierId {
    public value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Id del proveedor es requerido");
        if( typeof this.value !== "string" || this.value.trim().length < 5 ) throw ManagerError.badRequest("Id del proveedor no valido");
    }
}
