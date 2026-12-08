import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class UserCreatedAt {
    public value: Date;

    constructor(
        value: Date
    ){
        this.value = value;
        this.validate(value);
    }

    private validate( value: number | string | Date | undefined | null ){
        if( value == null || value == undefined || value == "" ){
            throw ManagerError.badRequest("Fecha de creacion es requerida");
        }

        const date = value instanceof Date?new Date(value.getTime()):new Date(value);

        if( Number.isNaN( date.getTime() ) ){
            throw ManagerError.badRequest("Fecha de creacion invalida");
        }
    }
}