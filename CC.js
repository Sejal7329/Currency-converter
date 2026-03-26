document.getElementById('btn').addEventListener('click', async function () {

  let amount = parseFloat(document.getElementById('amount').value);
  let fromCurrency = document.getElementById('fromCurrency').value;
  let toCurrency = document.getElementById('toCurrency').value;
  let result = document.getElementById('result');

  if (isNaN(amount) || amount <= 0) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  try {
    let response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);
    let data = await response.json();

    let rate = data.rates[toCurrency];
    let convertedAmount = amount * rate;

    result.textContent = `${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
  } 
  catch (error) {
    result.textContent = "Error fetching live exchange rates.";
  }

});