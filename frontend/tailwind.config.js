/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                risk: {
                    low: '#10B981', // emerald-500
                    medium: '#F59E0B', // amber-500
                    high: '#F97316', // orange-500
                    critical: '#EF4444', // red-500
                },
                slate: {
                    850: '#1e293b', // Custom dark slate
                    950: '#020617', // Extremely dark slate
                }
            }
        },
    },
    plugins: [],
}
