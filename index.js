import Freecurrencyapi from '@everapi/freecurrencyapi-js';

const freecurrencyapi = new Freecurrencyapi('fca_live_ZseDA2GnJ1VL5RB5r4by5psgsbt6MtsupvdPaDcD');

convertCurrency('USD', 'INR', 3);

export async function convertCurrency(fromCurrency, toCurrency, units) {
    const response = await freecurrencyapi.latest({
        base_currency: fromCurrency,
        currencies: toCurrency
    });
    const rate = response.data[toCurrency];
    console.log(rate);
    return units * rate;
}