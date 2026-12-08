import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class RoleDescription {
    public value: string;

    constructor(
        value: string
    ){
        this.value = typeof value === "string" ? value.trim() : value;
        this.validate();
    }

    private validate(){
        if( typeof this.value !== "string" ) throw ManagerError.badRequest("Descripcion del rol debe ser un texto");
        if( this.value.length > 255 ) throw ManagerError.badRequest("Descripcion del rol es muy larga");
    }
}
