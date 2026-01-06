function calculateTrip() {
    const dailyBaseRate = parseFloat(document.getElementById('calc-dest').value);
    const travellers = parseInt(document.getElementById('calc-travellers').value);
    const days = parseInt(document.getElementById('calc-days').value);
    
    const styleRadios = document.getElementsByName('style');
    let styleMultiplier = 1;
    for (const radio of styleRadios) {
        if (radio.checked) {
            styleMultiplier = parseFloat(radio.value);
            break;
        }
    }

    if (isNaN(travellers) || travellers < 1 || isNaN(days) || days < 1) {
        alert('Please enter valid number of travellers and days.');
        return;
    }

    const totalCost = dailyBaseRate * travellers * days * styleMultiplier;
    
    const destName = document.getElementById('calc-dest').options[document.getElementById('calc-dest').selectedIndex].text;
    const styleName = styleMultiplier === 1 ? 'Budget' : styleMultiplier === 1.6 ? 'Standard' : 'Luxury';

    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    });

    const resultBox = document.getElementById('result-box');
    const resultText = document.getElementById('result-text');

    resultText.innerHTML = `<strong>Estimated cost for ${travellers} travellers to ${destName} for ${days} days: ${formatter.format(totalCost)}</strong> – ${styleName} Travel Package.`;
    resultBox.style.background = '#e0f2fe';
    resultBox.style.borderColor = '#0ea5e9';
}