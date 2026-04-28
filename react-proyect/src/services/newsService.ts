import { api, ApiError } from './api';

export const getAll = async ({ filters }: { filters: { pais: string } }) => {
    try {
        let queryString = '';
        if (filters.pais) {
            queryString += `?pais=${filters.pais}`;
        }

        const response = await api(`/news${queryString}`);
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error('Error fetching news:', error);
        throw error;
    }
}

export const createNew = async (title: string, content: string, pais: string) => {
    try {
        const response = await api('/news', {
            method: 'POST',
            body: JSON.stringify({
                title, content, pais
            })
        });
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error('Error creating news:', error);
        throw error;
    }
}

export const getOneById = async (id: number | string) => {
    try {
        const response = await api(`/news/${id}`);
        const data = await response.json();

        if (!response.status.toString().startsWith("2")) {
            throw new ApiError(
                data.message,
                response.status,
            );
        }

        return data.data;
    } catch (error) {
        throw error;
    }
}