const monthlyInvestment = document.getElementById('monthly-investment');
const annualInterestRate = document.getElementById('annual-interest-rate');
const investmentPeriod = document.getElementById('investment-period');
const calculateButton = document.getElementById('calculate-button');
const result = document.getElementById('result');
const myChart = document.getElementById('myChart');

let chart;

calculateButton.addEventListener('click', () => {
    const monthlyInvestmentValue = parseFloat(monthlyInvestment.value);
    const annualInterestRateValue = parseFloat(annualInterestRate.value) / 100;
    const investmentPeriodValue = parseInt(investmentPeriod.value);

    const monthlyRate = annualInterestRateValue / 12;
    const totalMonths = investmentPeriodValue * 12;

    let futureValue = 0;
    const chartData = [];
    const labels = [];

    for (let i = 1; i <= totalMonths; i++) {
        futureValue = (futureValue + monthlyInvestmentValue) * (1 + monthlyRate);
        if (i % 12 === 0) {
            chartData.push(futureValue);
            labels.push(`${i / 12}年`);
        }
    }

    result.textContent = Math.round(futureValue).toLocaleString();

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(myChart, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: '資産額',
                data: chartData,
                borderColor: 'rgba(75, 192, 192, 1)',
                tension: 0.1
            }]
        },
    });
});

// 初期計算
calculateButton.click();