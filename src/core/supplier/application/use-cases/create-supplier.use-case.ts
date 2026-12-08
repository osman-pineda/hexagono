import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { CreateSupplierCommand } from "../../domain/commands/create-supplier.command";
import { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import { SupplierAddress } from "../../domain/value-objects/supplier-address";
import { SupplierContactName } from "../../domain/value-objects/supplier-contact-name";
import { SupplierEmail } from "../../domain/value-objects/supplier-email";
import { SupplierName } from "../../domain/value-objects/supplier-name";
import { SupplierPhone } from "../../domain/value-objects/supplier-phone";
import { SupplierRif } from "../../domain/value-objects/supplier-rif";
import { CreateSupplierRequest } from "../dtos/requests/create-supplier.request";
import { SupplierResponse } from "../dtos/responses/supplier.response";

interface UseCase {
    execute( createSupplierRequest: CreateSupplierRequest ): Promise<SupplierResponse>
}

export class CreateSupplierUseCase implements UseCase {

    constructor(
        private readonly supplierRepositoryPort: SupplierRepositoryPort,
    ){}

    async execute(createSupplierRequest: CreateSupplierRequest): Promise<SupplierResponse> {
        const { name, rif, contactName, email, phone, address } = createSupplierRequest;

        const command = new CreateSupplierCommand(
            new SupplierName(name),
            new SupplierRif(rif),
            new SupplierContactName(contactName),
            new SupplierEmail(email),
            new SupplierPhone(phone),
            new SupplierAddress(address),
        );

        const supplierByRif = await this.supplierRepositoryPort.findOneByRif(command.rif);
        if( supplierByRif ) throw ManagerError.conflict("Ya existe un proveedor con ese RIF");

        const supplierByEmail = await this.supplierRepositoryPort.findOneByEmail(command.email);
        if( supplierByEmail ) throw ManagerError.conflict("Ya existe un proveedor con ese email");

        const supplier = await this.supplierRepositoryPort.save(command);

        return supplier.mapToPrimitive();
    }
}
