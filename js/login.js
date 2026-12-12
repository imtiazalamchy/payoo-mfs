let inputNumberLogin = document.getElementById("inputNumberLogin")
let inputPinLogin = document.getElementById("inputPinLogin")
let btnLogin = document.getElementById("btnLogin")
let errorLogin = document.getElementById("errorLogin")

btnLogin.addEventListener("click", ()=>{
    if (inputNumberLogin.value === "01725533295" && inputPinLogin.value === "1234") {
        // alert ("Login Success!")
        window.location.href = "dashboard.html"
    } else {
        errorLogin.style.display= "block"
        errorLogin.innerHTML = "Please fill in all fields with a valid PIN."
    }
})
