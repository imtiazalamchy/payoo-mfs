// TOP NAVBAR PART START

let mainBalance = document.getElementById ("mainBalance")
let mainIcon = document.getElementById("mainIcon")
let btnLogOut = document.getElementById("btnLogOut")

mainIcon.addEventListener("click", ()=>{
    latestPaymentPart.style.display = "block"
    addMoneyPart.style.display = "none"
    cashOutPart.style.display = "none"
})

btnLogOut.addEventListener ("click", ()=> {
    window.location.href = "index.html"
})

let errorLogin = document.getElementById ("errorLogin")

// TOP NAVBAR PART END

// ADD MONEY PART START

let addMoneyFeature = document.getElementById ("addMoneyFeature")
let addMoneyPart = document.getElementById ("addMoneyPart")
let latestPaymentPart = document.getElementById ("latestPaymentPart")

let btnAddMoney = document.getElementById ("btnAddMoney")
let inputSelectBank = document.getElementById ("inputSelectBank")
let inputAccountNumber = document.getElementById ("inputAccountNumber")
let inputAddAmount = document.getElementById ("inputAddAmount")
let inputPinAddMoney = document.getElementById ("inputPinAddMoney")

addMoneyFeature.addEventListener("click", ()=> {
    latestPaymentPart.style.display = "none"
    addMoneyPart.style.display = "block"
    cashOutPart.style.display = "none"
})

btnAddMoney.addEventListener ("click", ()=>{
    if (inputSelectBank.value==="" || inputAccountNumber.value==="" || inputAddAmount.value==="" || inputPinAddMoney.value!=="1234") {
        errorLogin.style.display= "block"
        errorLogin.innerHTML = "Please fill in all fields with a valid PIN."
    } else {
        errorLogin.style.display= "none"
        let newAddBalance = Number(mainBalance.innerText)
        let newAddAmount = Number(inputAddAmount.value)
        mainBalance.innerText = newAddBalance + newAddAmount
    }
    inputSelectBank.value = ""
    inputAccountNumber.value = ""
    inputAddAmount.value = ""
    inputPinAddMoney.value = ""
})

// ADD MONEY PART END

// CASH OUT PART START

let cashOutPart = document.getElementById ("cashOutPart")
let cashOutFeature = document.getElementById ("cashOutFeature")
let inputAgentNumber = document.getElementById ("inputAgentNumber")
let inputWithdrawAmount = document.getElementById ("inputWithdrawAmount")
let inputPinCashOut = document.getElementById ("inputPinCashOut")
let btnWithdrawMoney = document.getElementById ("btnWithdrawMoney")
let errorCashOut = document.getElementById ("errorCashOut")

cashOutFeature.addEventListener ("click", ()=>{
    latestPaymentPart.style.display = "none"
    addMoneyPart.style.display = "none"
    cashOutPart.style.display = "block"
})

btnWithdrawMoney.addEventListener ("click", ()=> {
    let newCashOutBalance = Number (mainBalance.innerText)
    let newinputWithdrawAmount = Number (inputWithdrawAmount.value)
    if (inputAgentNumber.value === "" || inputWithdrawAmount.value === "" || inputPinCashOut.value !== "1234") {
    errorCashOut.style.display= "block"
    errorCashOut.innerHTML = "Invalid agent number, amount, or PIN. Please try again."
    } else if (newinputWithdrawAmount >= newCashOutBalance || newinputWithdrawAmount <=0) {
        errorCashOut.style.display= "block"
        errorCashOut.innerHTML = "Insufficient balance or invalid amount. Please enter a valid withdrawal amount."
    } else {
        errorCashOut.style.display = "none"
        mainBalance.innerText = newCashOutBalance - newinputWithdrawAmount
    }
    inputAgentNumber.value = ""
    inputWithdrawAmount.value = ""
    inputPinCashOut.value = ""
})

// CASH OUT PART END
