import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class EmployeeSalary {
    public value: number;

    constructor(
        value: number | string
    ){
        this.value = Number(value);
        this.validate();
    }

    private validate(){
        if( Number.isNaN(this.value) ) throw ManagerError.badRequest("Salario del empleado debe ser un numero");
        if( this.value <= 0 ) throw ManagerError.badRequest("Salario del empleado debe ser mayor a 0");
    }
}
