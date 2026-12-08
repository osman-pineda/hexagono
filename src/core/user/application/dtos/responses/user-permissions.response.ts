export interface UserPermissionsResponse {
    userId: string;
    roles: { id: string, name: string }[];
    permissions: string[];
}
