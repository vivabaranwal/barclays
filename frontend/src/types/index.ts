export const RiskTier = {
    LOW: 'Low',
    MEDIUM: 'Medium',
    HIGH: 'High',
    CRITICAL: 'Critical'
} as const;

export type RiskTier = typeof RiskTier[keyof typeof RiskTier];

export interface User {
    id: string;
    name: string;
    role: 'admin' | 'analyst' | 'agent';
    email: string;
}

export interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    riskScore: number; // 0-100
    riskTier: RiskTier;
    lastTransactionDate: string;
    outstandingBalance: number;
}

export interface Intervention {
    id: string;
    customerId: string;
    type: 'Email' | 'SMS' | 'Call' | 'Push';
    status: 'Pending' | 'Sent' | 'Failed' | 'Completed';
    createdAt: string;
}

export interface Alert {
    id: string;
    customerId: string;
    riskScore: number;
    createdAt: string;
    status: 'New' | 'Investigating' | 'Resolved';
    assignee?: string;
}
