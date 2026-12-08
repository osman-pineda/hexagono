export class PaginationRequest {
    constructor(
        public page: number,
        public limit: number,
    ){}

    static validate(data: {[key: string]: any}): [string | undefined, PaginationRequest | undefined]{
        const { page = 1, limit = 10 } = data ?? {};

        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        if( !Number.isInteger(pageNumber) || pageNumber < 1 ) return ["page debe ser un numero entero mayor o igual a 1", undefined];
        if( !Number.isInteger(limitNumber) || limitNumber < 1 ) return ["limit debe ser un numero entero mayor o igual a 1", undefined];
        if( limitNumber > 100 ) return ["limit no puede ser mayor a 100", undefined];

        return [undefined, new PaginationRequest(pageNumber, limitNumber)];
    }
}
