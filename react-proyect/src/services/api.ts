export function api(relativePath: string, options: { method?: string, body?: any, } = {}) {
    const baseUrl = 'http://localhost:3000';
    return fetch(
        `${baseUrl}${relativePath}`,
        { 
            headers: {
                ['Content-Type']: 'application/json'
            },
            ...options, 
        }
    );
}

export class ApiError extends Error {
    status: number;
    constructor(message: string, status: number) {
        super(message);
        this.status = status;
    }
}