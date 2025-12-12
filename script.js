const allSliders = document.querySelectorAll('input[type="range"]');

function updateSliderColor(el) {
    let percentage = (el.value - el.min) / (el.max - el.min) * 100;
    el.style.backgroundSize = percentage + '% 100%';
}

allSliders.forEach(slider => {
    updateSliderColor(slider);
    slider.addEventListener('input', function () {
        updateSliderColor(this);
    });
});

let cashloanbtn = document.getElementById('cashloan-btn');
let depositBtn = document.getElementById('deposit-btn');
let carloanbtn = document.getElementById('carloan-btn');
let mortgagebtn = document.getElementById('mortgage-btn');

let cashloan = document.getElementById('cashloan');
let deposit = document.getElementById('deposit');
let carloan = document.getElementById('car-loan');
let kreditpotek = document.getElementById('kreditpotek');

let ipotekaResBox = document.getElementById('ipotekaRes');
cashloanbtn.onclick = function () {
    cashloan.style.display = "block";
    deposit.style.display = "none";
    carloan.style.display = "none";
    kreditpotek.style.display = "none";

    resetActiveButtons();
    cashloanbtn.classList.add("active");
    kre.style.display = "block";
    depo.style.display = "none";
    autokre.style.display = "none";
    ipotekaResBox.style.display = "none"

    calc();
}

depositBtn.onclick = function () {
    cashloan.style.display = "none";
    deposit.style.display = "block";
    carloan.style.display = "none";
    kreditpotek.style.display = "none";
    resetActiveButtons();
    depositBtn.classList.add("active");
    kre.style.display = "none";
    depo.style.display = "block";
    autokre.style.display = "none";
    ipotekaResBox.style.display = "none"

    calc();
}

carloanbtn.onclick = function () {
    cashloan.style.display = "none";
    deposit.style.display = "none";
    carloan.style.display = "block";
    kreditpotek.style.display = "none";
    resetActiveButtons();
    carloanbtn.classList.add("active");
    kre.style.display = "none";
    depo.style.display = "none";
    autokre.style.display = "block";
    ipotekaResBox.style.display = "none"


    calc();
}

mortgagebtn.onclick = function () {
    cashloan.style.display = "none";
    deposit.style.display = "none";
    carloan.style.display = "none";
    kreditpotek.style.display = "block";

    resetActiveButtons();
    mortgagebtn.classList.add("active");

    kre.style.display = "none";
    depo.style.display = "none";
    autokre.style.display = "none";
    ipotekaResBox.style.display = "block"

    calc();
}

function resetActiveButtons() {
    cashloanbtn.classList.remove("active");
    depositBtn.classList.remove("active");
    carloanbtn.classList.remove("active");
    mortgagebtn.classList.remove("active");
}









let electricbtn = document.getElementById('electric-btn');
let hybridbtn = document.getElementById('hybrid-btn');
let otherbtn = document.getElementById('other-btn');

let electric = document.getElementById('electric');
let hybrid = document.getElementById('hybrid');
let other = document.getElementById('other');

electricbtn.onclick = function () {
    electric.style.display = "block";
    hybrid.style.display = "none";
    other.style.display = "none";
}
hybridbtn.onclick = function () {
    electric.style.display = "none";
    hybrid.style.display = "block";
    other.style.display = "none";
}
otherbtn.onclick = function () {
    electric.style.display = "none";
    hybrid.style.display = "none";
    other.style.display = "block";
}

let electricamount = document.getElementById('electric-amount');
let electricrange = document.getElementById('electric-range');
let valueElektF = document.getElementById('valueElektF');
let rangeElektF = document.getElementById('rangeElektF');
let valueElektM = document.getElementById('valueElektM');
let rangeElektM = document.getElementById('rangeElektM');

electricrange.oninput = function () {
    electricamount.textContent = electricrange.value + " ₼";
    x5 = +electricrange.value
    calc()
}
rangeElektF.oninput = function () {
    valueElektF.textContent = rangeElektF.value + "%";
    x6 = +rangeElektF.value
    calc()
}
rangeElektM.oninput = function () {
    valueElektM.textContent = rangeElektM.value + " ay";
    x7 = +rangeElektM.value
    calc()
}

let hybridamount = document.getElementById('hybrid-amount');
let rangeHibrid = document.getElementById('rangeHibrid');
let valueHibridF = document.getElementById('valueHibridF');
let rangeHibridF = document.getElementById('rangeHibridF');
let valueHibridM = document.getElementById('valueHibridM');
let rangeHibridM = document.getElementById('rangeHibridM');

rangeHibrid.oninput = function () {
    hybridamount.textContent = rangeHibrid.value + " ₼";
    x10 = +rangeHibrid.value;
    calc();
}
rangeHibridF.oninput = function () {
    valueHibridF.textContent = rangeHibridF.value + "%";
    x11 = +rangeHibridF.value;
    calc();
}
rangeHibridM.oninput = function () {
    valueHibridM.textContent = rangeHibridM.value + " ay";
    x12 = +rangeHibridM.value;
    calc();
}


let valueDiger = document.getElementById('valueDiger');
let rangeDiger = document.getElementById('rangeDiger');
let valueDigerF = document.getElementById('valueDigerF');
let rangeDigerF = document.getElementById('rangeDigerF');
let valueDigerM = document.getElementById('valueDigerM');
let rangeDigerM = document.getElementById('rangeDigerM');

rangeDiger.oninput = function () {
    valueDiger.textContent = rangeDiger.value + " ₼";
    x13 = +rangeDiger.value;
    calc();
}
rangeDigerF.oninput = function () {
    valueDigerF.textContent = rangeDigerF.value + "%";
    x14 = +rangeDigerF.value;
    calc();
}
rangeDigerM.oninput = function () {
    valueDigerM.textContent = rangeDigerM.value + " ay";
    x15 = +rangeDigerM.value;
    calc();
}

let kre = document.getElementById('kre');
let depo = document.getElementById('depo');
let autokre = document.getElementById('autokre');

let value = document.getElementById('value');
let range = document.getElementById('range');
let value1 = document.getElementById('value1');
let range1 = document.getElementById('range1');
let value2 = document.getElementById('value2');
let range2 = document.getElementById('range2');
let value3 = document.getElementById('value3');
let range3 = document.getElementById('range3');
let value4 = document.getElementById('value4');
let value8 = document.getElementById('value8');
let range8 = document.getElementById('range8');
let value9 = document.getElementById('value9');
let range9 = document.getElementById('range9');
let value10 = document.getElementById('value10');
let range10 = document.getElementById('range10');

let amount = 10000,
    term = 12,
    interestrate = 12, x3 = 300, x4 = 3,
    x5 = 300, x6 = 10, x7 = 3,  
    x8 = 300, x9 = 3,           
    x10 = 300, x11 = 10, x12 = 3,
    x13 = 300, x14 = 10, x15 = 3, x16 = 8;

function calc() {
    if (amount > 0) {
        let g = (( amount * interestrate) / 100 + amount) / term;
        if (document.getElementById('cashloan-res')) {
            document.getElementById('cashloan-res').innerHTML = `
                <div style="text-align: center;">
                    <span style="font-size: 16px; opacity: 0.8; letter-spacing: 1px; text-transform: uppercase;">Aylıq ödəniş</span>
                    <h1 style="font-size: 48px; margin: 5px 0 20px 0; font-weight: 700;">${g.toFixed(2)} ₼</h1>
                </div>`;
        }

        let a = ((x3 * 8) / 100) / x4;
        let b = (a * 25) / 100;

        depo.innerHTML = `
            <div class="result-row">
                <span>Ümumi qazanc:</span>
                <strong>${a.toFixed(2)} ₼</strong>
            </div>
            <div class="result-row" style="border:none">
                <span>Hər ay ödənilən:</span>
                <strong>${b.toFixed(2)} ₼</strong>
            </div>
             `;


        let secilenMebleg = 0;
        let secilenFaiz = 0;
        let secilenMuddet = 1;

        if (electric.style.display === "block") {
            secilenMebleg = x5; secilenFaiz = x6; secilenMuddet = x7;
        }
        else if (hybrid.style.display === "block") {
            secilenMebleg = x10; secilenFaiz = x11; secilenMuddet = x12;
        }
        else if (other.style.display === "block") {
            secilenMebleg = x13; secilenFaiz = x14; secilenMuddet = x15;
        } else {
            secilenMebleg = x5; secilenFaiz = x6; secilenMuddet = x7;
        }

        let f = secilenMebleg - ((secilenMebleg * secilenFaiz) / 100);
        let o = f / secilenMuddet;

        autokre.innerHTML = `
            <div class="result-row">
                <span>Kredit məbləği:</span>
                <strong>${f.toFixed(2)} ₼</strong>
            </div>
            <div class="result-row">
                <span>Faiz dərəcəsi:</span>
                <strong>${secilenFaiz}%</strong>
            </div>
            <div class="result-row" style="border:none; margin-top:10px;">
                <span>Aylıq ödəniş:</span>
                <strong style="font-size:22px; color:#fff;">${o.toFixed(2)} ₼</strong>
            </div> 
            `;


        let meblegPot = x8;
        let illikFaizPot = x16;
        let muddetAyPot = x9;

        let r = illikFaizPot / 1200;
        let ayliqOdenisPot;

        if (illikFaizPot == 0) {
            ayliqOdenisPot = meblegPot / muddetAyPot;
        } else {
            ayliqOdenisPot = (meblegPot * r * Math.pow(1 + r, muddetAyPot)) / (Math.pow(1 + r, muddetAyPot) - 1);
        }

        let ipotekaDiv = document.getElementById('ipotekaResult');

        if (ipotekaDiv) {
            ipotekaDiv.innerHTML = `
                <div class="result-row">
                    <span>Məbləğ:</span>
                    <strong>${meblegPot} ₼</strong>
                </div>
                <div class="result-row">
                    <span>İllik faiz:</span>
                    <strong>${illikFaizPot}%</strong>
                </div>
                
                <div style="text-align: center; margin-top: 15px;">
                    <span style="font-size: 16px; opacity: 0.8; letter-spacing: 1px; text-transform: uppercase;">Aylıq ödəniş</span>
                    <h1 style="font-size: 42px; margin: 5px 0 0 0; font-weight: 700;">${ayliqOdenisPot.toFixed(2)} ₼</h1>
                </div>
            `;
        }
    }
}

range.oninput = function () {
    value.textContent = range.value + " ₼";
    amount = +range.value;
    calc()
}


range1.oninput = function () {
    value1.textContent = range1.value + " ay";
    term = +range1.value;
    calc()

}

range2.oninput = function () {
    value2.textContent = Number(range2.value).toFixed(1) + "%";
    interestrate = +range2.value
    calc()
}


range3.oninput = function () {
    value3.textContent = range3.value + " ₼"
    x3 = +range3.value
    calc()
}

range8.oninput = function () {
    value8.textContent = range8.value + " ₼"
    x8 = +range8.value
    calc()
}

range9.oninput = function () {
    value9.textContent = range9.value + "ay"
    x9 = +range9.value
    calc()
}
range10.oninput = function () {
    value10.textContent = range10.value + "%";
    x16 = +range10.value;
    calc();
}


calc()




















const freqContainer = document.getElementById('payment-type');

freqContainer.addEventListener('click', function(event) {
    if (event.target.classList.contains('payment-btn')) {

        const currentActive = freqContainer.querySelector('.active-freq');
        if (currentActive) {
            currentActive.classList.remove('active-freq');
        }

        event.target.classList.add('active-freq');

        currentPaymentFrequency = event.target.getAttribute('data-type');
        
    }
});



let currentCurrency = 'AZN'; 
let currentDepositInterestRate = 8; 

const currencyContainer = document.getElementById('currency');
const currencyResultDisplay = document.getElementById('valyutaGosterici');

currencyContainer.addEventListener('click', function(event) {
    if (event.target.classList.contains('currency-btn')) {
        
        const currentActive = currencyContainer.querySelector('.active-currency');
        if (currentActive) {
            currentActive.classList.remove('active-currency');
        }

        event.target.classList.add('active-currency');

        currentCurrency = event.target.getAttribute('data-currency');

        if (currentCurrency === 'USD') {
             currentDepositInterestRate = 2; 
        } else {
             currentDepositInterestRate = 8; 
        }
        
        // currencyResultDisplay.innerText = `Valyuta: ${currentCurrency}`;

    }
});





let currentDuration = 3; 

const container = document.getElementById('durationContainer');
const resultDisplay = document.getElementById('secilenMuddetGosterici');

container.addEventListener('click', function(event) {
    if (event.target.classList.contains('duration-btn')) {
        
        const currentActive = container.querySelector('.active');
        if (currentActive) {
            currentActive.classList.remove('active');
        }

        event.target.classList.add('active');

        currentDuration = event.target.getAttribute('data-duration');
    }
});