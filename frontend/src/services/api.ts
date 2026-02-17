import axios from 'axios';
import { generateMockCustomers, generateMockAlerts } from '../utils/mockData';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Mock Adapter using Interceptors for development
// In a real scenario, use msw or similar, but here we keep it simple as requested
if (import.meta.env.DEV) {
    const customers = generateMockCustomers(50);
    const alerts = generateMockAlerts(20);

    api.interceptors.request.use(async (config) => {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));

        if (config.method === 'get' && config.url === '/customers') {
            throw { response: { status: 200, data: customers } }; // Hacky way to return mock data via interceptor error or just adapter
        }

        return config;
    });

    // A better way is replacing the adapter
    api.defaults.adapter = async (config) => {
        await new Promise(resolve => setTimeout(resolve, 600)); // Simulate latency

        try {
            if (config.url?.includes('/customers')) {
                // detail
                const id = config.url.split('/').pop();
                if (id && id.startsWith('CUST-')) {
                    const customer = customers.find(c => c.id === id);
                    return { data: customer, status: 200, statusText: 'OK', headers: {}, config };
                }
                return { data: customers, status: 200, statusText: 'OK', headers: {}, config };
            }

            if (config.url?.includes('/alerts')) {
                return { data: alerts, status: 200, statusText: 'OK', headers: {}, config };
            }

            if (config.url?.includes('/dashboard/summary')) {
                return {
                    data: {
                        totalCustomers: 5000,
                        highRiskCount: 150,
                        avgRiskScore: 42,
                        dailyAlerts: 24
                    },
                    status: 200, statusText: 'OK', headers: {}, config
                };
            }
        } catch (e) {
            return { data: null, status: 404, statusText: 'Not Found', headers: {}, config };
        }

        return { data: null, status: 404, statusText: 'Not Found', headers: {}, config };
    };
}

export default api;
