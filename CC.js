
document.getElementById('btn').addEventListener('click', function () {
    let amount = parseFloat(document.getElementById('amount').value);
    let fromCurrency = document.getElementById('fromCurrency').value;
    let toCurrency = document.getElementById('toCurrency').value;
    let result = document.getElementById('result');

    if (isNaN(amount) || amount <= 0) {
        result.textContent = 'Please enter a valid amount.';
        return;
    }

    let exchangeRates = {
        'USD_INR': 86,
        'INR_USD': 0.012
    };

    let convertedAmount;

    if (fromCurrency === "USD" && toCurrency === "INR") {
        convertedAmount = amount * exchangeRates['USD_INR'];
    } else if (fromCurrency === "INR" && toCurrency === "USD") {
        convertedAmount = amount * exchangeRates['INR_USD'];
    } else {
        convertedAmount = amount; // Same currency, no conversion
    }

    result.textContent = `${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
});
