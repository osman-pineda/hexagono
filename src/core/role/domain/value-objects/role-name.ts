import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class RoleName {
    public value: string;

    constructor(
        value: string
    ){
        this.value = typeof value === "string" ? value.trim().toUpperCase() : value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Nombre del rol es requerido");
        if( typeof this.value !== "string" ) throw ManagerError.badRequest("Nombre del rol debe ser un texto");
        if( !/^[A-Z_]{3,30}$/.test(this.value) ) throw ManagerError.badRequest("Nombre del rol no valido, solo letras y '_' (3 a 30 caracteres)");
    }
}
