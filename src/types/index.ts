export interface User{
    id: number;
    name: string;
    email: string;
}

export interface Location{
    id: number;
    name: string;
    building: string;
    floor: number;
    status: string;
    description: string;
}

export interface Tickets{
    id: number;
    resourceId: string;
    resourceName: string;
    description: string;
    status: string;
}