import { differenceInDays, parseISO, addYears, addMonths, isBefore, isAfter, subDays } from 'date-fns';

export const logic = {
    // Calculate potential monthly and yearly spend
    calculateTotals: (subscriptions) => {
        let monthlyTotal = 0;
        let yearlyTotal = 0;

        subscriptions.forEach(sub => {
            const price = parseFloat(sub.price) || 0;
            if (sub.frequency === 'Monthly') {
                monthlyTotal += price;
                yearlyTotal += price * 12;
            } else if (sub.frequency === 'Yearly') {
                monthlyTotal += price / 12;
                yearlyTotal += price;
            }
        });

        return {
            monthly: monthlyTotal.toFixed(2),
            yearly: yearlyTotal.toFixed(2)
        };
    },

    // Check for upcoming annual renewals within 14 days
    checkRenewalAlerts: (subscriptions) => {
        const alerts = [];
        const today = new Date();

        subscriptions.forEach(sub => {
            if (sub.frequency === 'Yearly' && sub.paymentDate) {
                const paymentDate = parseISO(sub.paymentDate);
                // Naive next payment calculation (assuming paymentDate is the start or last payment)
                // Ideally we should calculate the *next* occurrence.
                // For simplicity, let's assume paymentDate is the *next* payment date or we project it.
                // If paymentDate is in the past, we project forward.

                let nextPayment = paymentDate;
                while (isBefore(nextPayment, today)) {
                    nextPayment = addYears(nextPayment, 1);
                }

                const daysUntil = differenceInDays(nextPayment, today);

                if (daysUntil >= 0 && daysUntil <= 14) {
                    alerts.push({
                        id: sub.id,
                        name: sub.name,
                        message: `Renews in ${daysUntil} days`,
                        type: 'renewal',
                        date: nextPayment
                    });
                }
            } else if (sub.frequency === 'Monthly' && sub.paymentDate) {
                // Similar verify for monthly if needed, but requirements said "alerta anual" specifically.
                // But "30 days" renewals for dashboard.
            }
        });
        return alerts;
    },

    // Check for subscriptions not updated in > 60 days
    findForgotten: (subscriptions) => {
        const forgotten = [];
        const today = new Date(); // Use local time for logic

        subscriptions.forEach(sub => {
            if (sub.updatedAt) {
                const lastUpdate = parseISO(sub.updatedAt);
                const daysSince = differenceInDays(today, lastUpdate);

                if (daysSince > 60) {
                    forgotten.push({
                        id: sub.id,
                        name: sub.name,
                        message: `No activity for ${daysSince} days`,
                        type: 'forgotten'
                    });
                }
            }
        });
        return forgotten;
    },

    // Detect duplicates by name and price
    detectDuplicates: (subscriptions) => {
        const duplicates = [];
        const seen = {};

        subscriptions.forEach(sub => {
            const key = `${sub.name.toLowerCase()}-${sub.price}`;
            if (seen[key]) {
                duplicates.push({
                    id: sub.id,
                    name: sub.name,
                    message: 'Potential duplicate subscription',
                    type: 'duplicate'
                });
            } else {
                seen[key] = true;
            }
        });
        return duplicates;
    },

    // Get upcoming payments for the next 30 days (for Dashboard)
    getUpcomingPayments: (subscriptions) => {
        const upcoming = [];
        const today = new Date();
        const next30Days = addMonths(today, 1); // Approx 30 days

        subscriptions.forEach(sub => {
            let nextPayment = parseISO(sub.paymentDate);

            // Project forward to find the next occurrence after/on today
            while (isBefore(nextPayment, today)) {
                if (sub.frequency === 'Yearly') {
                    nextPayment = addYears(nextPayment, 1);
                } else {
                    nextPayment = addMonths(nextPayment, 1);
                }
            }

            // Check if it falls within the window
            if (isBefore(nextPayment, next30Days)) {
                upcoming.push({
                    ...sub,
                    nextPaymentDate: nextPayment.toISOString()
                });
            }
        });

        return upcoming.sort((a, b) => new Date(a.nextPaymentDate) - new Date(b.nextPaymentDate));
    }
};
