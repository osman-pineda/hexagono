import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class EmployeeCreatedAt {
    public value: Date;

    constructor(
        value: Date | string
    ){
        this.value = value instanceof Date ? value : new Date(value);
        this.validate();
    }

    private validate(){
        if( Number.isNaN( this.value.getTime() ) ) throw ManagerError.badRequest("Fecha de creacion del empleado invalida");
    }
}
