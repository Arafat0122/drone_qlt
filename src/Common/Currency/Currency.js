// Example rates if API fails
const FALLBACK_RATES = { USD: 0.0084, AED: 0.031, EUR: 0.0079, BDT: 1 };

export const getCurrencyData = async () => {
    try {
        // 1. Detect Currency Code (e.g., "USD", "AED")
        const locale = Intl.NumberFormat().resolvedOptions().locale;
        const currencyCode = new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD' })
            .resolvedOptions().currency || 'BDT';

        // 2. Fetch Live Rates from BDT
        const res = await fetch(`https://open.er-api.com/v6/latest/BDT`);
        const data = await res.json();

        return {
            code: currencyCode,
            rate: data.rates[currencyCode] || 1,
            symbol: new Intl.NumberFormat(locale, { style: 'currency', currency: currencyCode })
                .format(0).replace(/\d/g, '').trim()
        };
    } catch {
        return { code: 'BDT', rate: 1, symbol: '৳' };
    }
};