import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class PermissionName {
    public value: string;

    constructor(
        value: string
    ){
        this.value = typeof value === "string" ? value.trim().toLowerCase() : value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Nombre del permiso es requerido");
        if( typeof this.value !== "string" ) throw ManagerError.badRequest("Nombre del permiso debe ser un texto");
        if( !/^[a-z_-]{2,50}:[a-z_-]{2,50}$/.test(this.value) ) throw ManagerError.badRequest("Nombre del permiso no valido, use el formato 'recurso:accion' (Ej: customers:create)");
    }
}
