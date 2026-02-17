import { RiskTier } from '../types';
import type { Customer, Alert } from '../types';

const subDays = (date: Date, days: number) => {
    const result = new Date(date);
    result.setDate(result.getDate() - days);
    return result;
};

export const generateMockCustomers = (count: number): Customer[] => {
    return Array.from({ length: count }).map((_, i) => ({
        id: `CUST-${1000 + i}`,
        name: `Customer ${i + 1}`,
        email: `customer${i + 1}@example.com`,
        phone: `+1-555-01${i.toString().padStart(2, '0')}`,
        riskScore: Math.floor(Math.random() * 100),
        riskTier: Math.random() > 0.7 ? RiskTier.HIGH : Math.random() > 0.4 ? RiskTier.MEDIUM : RiskTier.LOW,
        lastTransactionDate: subDays(new Date(), Math.floor(Math.random() * 30)).toISOString(),
        outstandingBalance: Math.floor(Math.random() * 5000)
    }));
};

export const generateMockAlerts = (count: number): Alert[] => {
    return Array.from({ length: count }).map((_, i) => ({
        id: `ALRT-${2000 + i}`,
        customerId: `CUST-${1000 + Math.floor(Math.random() * count)}`,
        riskScore: 70 + Math.floor(Math.random() * 30),
        createdAt: subDays(new Date(), Math.floor(Math.random() * 7)).toISOString(),
        status: Math.random() > 0.5 ? 'New' : 'Investigating',
        assignee: Math.random() > 0.7 ? 'Agent Smith' : undefined
    }));
};
