import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { UpdateSupplierCommand } from "../../domain/commands/update-supplier.command";
import { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import { SupplierAddress } from "../../domain/value-objects/supplier-address";
import { SupplierContactName } from "../../domain/value-objects/supplier-contact-name";
import { SupplierEmail } from "../../domain/value-objects/supplier-email";
import { SupplierId } from "../../domain/value-objects/supplier-id";
import { SupplierName } from "../../domain/value-objects/supplier-name";
import { SupplierPhone } from "../../domain/value-objects/supplier-phone";
import { SupplierRif } from "../../domain/value-objects/supplier-rif";
import { UpdateSupplierRequest } from "../dtos/requests/update-supplier.request";
import { SupplierResponse } from "../dtos/responses/supplier.response";

interface UseCase {
    execute( updateSupplierRequest: UpdateSupplierRequest ): Promise<SupplierResponse>
}

export class UpdateSupplierUseCase implements UseCase {

    constructor(
        private readonly supplierRepositoryPort: SupplierRepositoryPort,
    ){}

    async execute(updateSupplierRequest: UpdateSupplierRequest): Promise<SupplierResponse> {
        const { id, name, rif, contactName, email, phone, address } = updateSupplierRequest;

        const command = new UpdateSupplierCommand(
            new SupplierId(id),
            new SupplierName(name),
            new SupplierRif(rif),
            new SupplierContactName(contactName),
            new SupplierEmail(email),
            new SupplierPhone(phone),
            new SupplierAddress(address),
        );

        const supplierExists = await this.supplierRepositoryPort.findOneById(command.id);
        if( !supplierExists ) throw ManagerError.notFound("Proveedor no existe");

        const supplierByRif = await this.supplierRepositoryPort.findOneByRif(command.rif);
        if( supplierByRif && supplierByRif.id.value !== command.id.value ) throw ManagerError.conflict("Ya existe un proveedor con ese RIF");

        const supplierByEmail = await this.supplierRepositoryPort.findOneByEmail(command.email);
        if( supplierByEmail && supplierByEmail.id.value !== command.id.value ) throw ManagerError.conflict("Ya existe un proveedor con ese email");

        const supplier = await this.supplierRepositoryPort.update(command);
        if( !supplier ) throw ManagerError.notFound("Proveedor no existe");

        return supplier.mapToPrimitive();
    }
}
