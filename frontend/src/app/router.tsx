import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from './layout/MainLayout'; // Assuming default export or named export
import { LandingPage } from '../features/landing/LandingPage';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { CustomersPage } from '../features/customers/CustomersPage';
import { CustomerProfilePage } from '../features/customers/CustomerProfilePage';
import { RiskPage } from '../features/risk/RiskPage';
import { AlertsPage } from '../features/alerts/AlertsPage';
import { InterventionsPage } from '../features/interventions/InterventionsPage';
import { AnalyticsPage } from '../features/analytics/AnalyticsPage';
import { MonitoringPage } from '../features/monitoring/MonitoringPage';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <LandingPage />,
            },
            {
                path: 'dashboard',
                element: <DashboardPage />,
            },
            {
                path: 'customers',
                element: <CustomersPage />,
            },
            {
                path: 'customers/:customerId',
                element: <CustomerProfilePage />,
            },
            {
                path: 'risk',
                element: <RiskPage />,
            },
            {
                path: 'alerts',
                element: <AlertsPage />,
            },
            {
                path: 'interventions',
                element: <InterventionsPage />,
            },
            {
                path: 'analytics',
                element: <AnalyticsPage />,
            },
            {
                path: 'monitoring',
                element: <MonitoringPage />,
            },
        ],
    },
]);
