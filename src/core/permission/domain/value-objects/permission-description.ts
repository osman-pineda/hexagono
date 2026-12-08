import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class PermissionDescription {
    public value: string;

    constructor(
        value: string
    ){
        this.value = typeof value === "string" ? value.trim() : value;
        this.validate();
    }

    private validate(){
        if( typeof this.value !== "string" ) throw ManagerError.badRequest("Descripcion del permiso debe ser un texto");
        if( this.value.length > 255 ) throw ManagerError.badRequest("Descripcion del permiso es muy larga");
    }
}
