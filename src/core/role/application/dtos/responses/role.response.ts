export class RoleResponse {
    constructor(
        public id: string,
        public name: string,
        public description: string,
        public permissions: string[],
        public createdAt: Date,
    ){}
}
