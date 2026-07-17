const form = document.getElementById('converterForm')
const amount = document.getElementById('amount')
const fromCurrency = document.getElementById('fromCurrency')
const convertedAmount = document.getElementById('convertedAmount')
const toCurrency = document.getElementById('toCurrency')
const loading = document.querySelector('.loading')
const result = document.querySelector('.result')
const error = document.querySelector('.error')

const API_URL = 'https://api.exchangerate-api.com/v4/latest/'

async function convertMoney() {

    loading.style.display ='block'
    result.style.display='none'
    error.style.display='none'
    
    try {
        const response = await fetch(API_URL + fromCurrency.value)
        const data = await response.json()
        const rate = data.rates[toCurrency.value]
        const convertedRate = (amount.value * rate).toFixed(2)

        convertedAmount.value = convertedRate

        result.style.display='block'

        result.innerHTML = `
            <div style = "font-size: 1.4rem;">
                ${amount.value} ${fromCurrency.value} = ${convertedAmount.value} ${toCurrency.value} 
            </div>

            <div style = "font-size: 0.7rem; opacity: 0.8; margin-top: 5px;">
                Taxa 1 = ${fromCurrency.value} = ${rate} ${toCurrency.value} 
            </div>
        `
        
    } catch (err) {
        error.style.display='block'
        error.innerHTML= "Falha ao converter a moeda! tente novamente"
    }

    loading.style.display='none'
}

form.addEventListener('submit', function(event) {
    event.preventDefault()
    convertMoney()
    
})