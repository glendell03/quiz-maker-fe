import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from "axios";

class HttpClient {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000",
            headers: {
                "Content-Type": "application/json",
            },
        });
        this.setupInterceptors();
    }

    private setupInterceptors() {
        this.client.interceptors.request.use((config) => {
            const token = this.getAuthToken();

            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
            }

            return config;
        }, (error) => Promise.reject(this.handleError(error)));

        this.client.interceptors.response.use(
            (response) => response,
            (error) => Promise.reject(this.handleError(error)),
        );
    }

    private getAuthToken() {
        return "dev-token";
    }

    private handleError(error: AxiosError) {
        if (error.response) {
            const responseData = error.response.data as {
                message?: string;
                error?: string;
            };

            return {
                message: responseData?.message || responseData?.error ||
                    error.message || "An error occurred",
                status: error.response.status,
                code: error.code,
                data: responseData,
            };
        }

        if (error.request) {
            return {
                message: "No response from server",
                status: 0,
                code: error.code,
            };
        }

        return {
            message: error.message || "An unexpected error occurred",
            status: 0,
            code: error.code,
        };
    }

    async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.get<T>(url, config);
        return response.data;
    }

    async post<T>(
        url: string,
        data?: unknown,
        config?: AxiosRequestConfig,
    ): Promise<T> {
        const response = await this.client.post<T>(url, data, config);
        return response.data;
    }

    async put<T>(
        url: string,
        data?: unknown,
        config?: AxiosRequestConfig,
    ): Promise<T> {
        const response = await this.client.put<T>(url, data, config);
        return response.data;
    }

    async patch<T>(
        url: string,
        data?: unknown,
        config?: AxiosRequestConfig,
    ): Promise<T> {
        const response = await this.client.patch<T>(url, data, config);
        return response.data;
    }

    async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.delete<T>(url, config);
        return response.data;
    }
}

export const apiClient = new HttpClient();
