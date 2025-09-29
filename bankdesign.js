let arr = [];
let signup = document.querySelector(".signup-data form");

document.querySelector(".next").style.display = "none";


signup.addEventListener("submit", (e) => {
    e.preventDefault();

    let username = e.target.elements[0].value.trim();
    let password = e.target.elements[1].value.trim();
    let digits = true;

    if (username !== "" && password !== "") {
        for (let i = 0; i < password.length; i++) {
            let code = password.charCodeAt(i);
            if (code < 48 || code > 57) {
                digits = false;
                e.target.elements[1].value = "";
                e.target.elements[1].placeholder = "enter value between 0-9";
                break;

            }


        }
        for (let i = 0; i < arr.length; i++) {
            if (password == arr[i].pin) {
                digits = false;
                e.target.elements[1].value = "";
                e.target.elements[1].placeholder = "pin is already exits re-enter";
                break;
            }
        }


        if (digits) {
            let username = e.target.elements[0].value.trim();
            let password = e.target.elements[1].value.trim();
            verify(username, password);
            let p = document.createElement("p");
            p.innerHTML = "Congrats click next ";
            let d = document.querySelector(".para-sign");
            d.appendChild(p);
            next();



        }
    }

});

function next() {
    document.querySelector(".next").style.display = "block";
    document.querySelector(".next").addEventListener("click", () => {
        showpage("two");
    })
}
function verify(username, password) {
    const account = {
        name: username,
        pin: password,
        balance: 0,
        withdraw: 0,
        totalbalance: 0,
        transferfee: 0,
        utilitybalance: 0,
        transactionh: [],

    }
    arr.push(account);
    console.log(account.name);
    console.log(account.pin);
    console.log("arr", arr);

}
let depform = document.querySelector(".dep-f form");
let depicon = document.querySelector(".dep-f i ");
let checking = false;
let currentdepindex = null;
depform.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    let input = e.target.elements[0];
    let value = input.value.trim();
    if (!checking) {
        if (value === "") {
            input.placeholder = "enter pin code";
            return
        }
        for (let i = 0; i < value.length; i++) {
            let code = value.charCodeAt(i);
            if (code < 48 || code > 57) {
                valid = false;
                input.value = "";
                input.placeholder = "enter the value between 0-9";
                spin();
                return;
            }
        }

        let found = false;
        for (let i = 0; i < arr.length; i++) {
            if (value === String(arr[i].pin)) {
                found = true;
                currentdepindex = i;
                spin();
                let cardtotals = document.querySelectorAll(".am");
                cardtotals.forEach(am => {
                    am.innerText = "$" + arr[i].totalbalance;
                });
                break;

            }


        }
        if (!found) {
            input.value = "";
            input.placeholder = "your pin does not match";
            spin();
            return;

        }
        checking = true;
        input.value = "";
        input.placeholder = "enter the amount of deposit";
        spin();
        return;


    }
    if (checking == true && currentdepindex != null) {

        let depvalue = value;
        let depamount = Number(depvalue);
        if (depamount === 0 || depamount < 0) {
            input.value = "";
            input.placeholder = "your amount is insufficient";
            spin();
        }
        else {

            arr[currentdepindex].balance = depamount;
            arr[currentdepindex].totalbalance += depamount;
            let now = new Date().toLocaleString();
            arr[currentdepindex].transactionh.push({
                type: "Deposit",
                amount: depamount,
                date: now
            });

            let cardtotals = document.querySelectorAll(".am");
            cardtotals.forEach(am => {
                am.innerText = "$" + arr[currentdepindex].totalbalance;
            });


            input.value = "";
            input.placeholder = "Deposit successful!";
            spin();
        }

    }
    setTimeout(() => {
        checking = false;
        currentdepindex = null
        input.value = "";
        input.placeholder = "enter pin code";
    }, 2000);


});





depform.addEventListener("keypress", (e) => {
    console.log(e);
    if (e.code === "Enter") {
        e.preventDefault();
        depform.requestSubmit();

    }
})
depicon.addEventListener("click", () => {
    depform.requestSubmit();

})


let widthform = document.querySelector(".with-f form");
let widthicon = document.querySelector(".with-f i");
let checkingwith = false;
let currentdepwidth = null;

widthform.addEventListener("submit", (e) => {
    e.preventDefault();

    let input = e.target.elements[0];
    let value = input.value.trim();


    if (!checkingwith) {
        if (value === "") {
            input.placeholder = "enter the pin code";
            spinwith();
            return; 
        }

        for (let i = 0; i < value.length; i++) {
            let code = value.charCodeAt(i);
            if (code < 48 || code > 57) {
                input.value = "";
                input.placeholder = "enter the value between 0-9";
                spinwith();
                return;
            }
        }

        let found = false;
        for (let i = 0; i < arr.length; i++) {
            if (value === String(arr[i].pin)) {
                found = true;
                currentdepwidth = i;
                spinwith();
                let cardtotals = document.querySelectorAll(".am");
                cardtotals.forEach(am => {
                    am.innerText = "$" + arr[i].totalbalance;
                });
                break;
            }
        }

        if (!found) {
            input.value = "";
            input.placeholder = "your pin does not match";
            spinwith();
            return;
        }

        checkingwith = true;
        input.value = "";
        input.placeholder = "enter the amount of withdraw";
        spinwith();
        return;
    }

    if (checkingwith === true) {
        let widthamount = Number(value);

        if (widthamount <= 0 || widthamount > arr[currentdepwidth].totalbalance) {
            input.value = "";
            input.placeholder = "your amount is insufficient";
            spinwith();
            return;
            
        }

        arr[currentdepwidth].balance = widthamount;
        arr[currentdepwidth].totalbalance -= widthamount;

        let now = new Date().toLocaleString();
        arr[currentdepwidth].transactionh.push({
            type: "Withdraw",
            amount: widthamount,
            date: now
        });

        let cardtotals = document.querySelectorAll(".am");
        cardtotals.forEach(am => {
            am.innerText = "$" + arr[currentdepwidth].totalbalance;
        });

        input.value = "";
        input.placeholder = "Withdraw successful!";
        spinwith();
    }

   
    setTimeout(() => {
        currentdepwidth = null;
        checkingwith = false;
        input.value = "";
        input.placeholder = "enter pin code";
    }, 2000);
});

widthform.addEventListener("keypress", (e) => {
    if (e.code === "Enter") {
        e.preventDefault();
        widthform.requestSubmit();
    }
});

widthicon.addEventListener("click", () => {
    widthform.requestSubmit();
});


function spinwith() {
    setTimeout(() => {
        widthicon.classList.remove("fa-paper-plane");

    }, 100);

    setTimeout(() => {

        widthicon.classList.add("fa-spinner", "fa-spin");
    }, 110);

    setTimeout(() => {
        widthicon.classList.remove("fa-spinner", "fa-spin");
        widthicon.classList.add("fa-paper-plane");
    }, 1000);

}

let utilityform = document.querySelector(".utility-f form");
let utilityicon = document.querySelector(".utility-f i ");
let checkingulility = false;
let currentdeputility = false;
utilityform.addEventListener("submit", (e) => {
    e.preventDefault();

    let input = e.target.elements[0];
    let value = input.value.trim();
    if (!checkingulility) {
        if (value === "") {
            input.placeholder = "enter the pin code";
            spinutility();
        }
        for (let i = 0; i < value.length; i++) {
            let code = value.charCodeAt(i);
            if (code < 48 || code > 57) {
                valid = false;

                input.value = "";
                input.placeholder = "enter the value between 0-9";
                spinutility();
                return;
            }
        }

        let found = false;
        for (let i = 0; i < arr.length; i++) {
            if (value === String(arr[i].pin)) {
                found = true;
                currentdeputility = i;
                spinutility();
                let cardtotals = document.querySelectorAll(".am");
                cardtotals.forEach(am => {
                    am.innerText = "$" + arr[i].totalbalance;
                });
                break;



            }


        }
        if (!found) {
            input.value = "";
            input.placeholder = "your pin does not match";
            spinutility();

            return;

        }
        checkingulility = true;
        input.value = "";
        input.placeholder = "enter the amount of bill";
        return;
    }

    if (checkingulility == true) {


        utilityvalue = value;
        utilityamount = Number(utilityvalue);

        if (utilityamount < 0 || utilityamount > arr[currentdeputility].totalbalance) {
            input.value = "";
            input.placeholder = "your amount is insufficient"
            spinutility();


        }
        else {
            arr[currentdeputility].balance = utilityamount;
            arr[currentdeputility].totalbalance -= utilityamount;
            let now = new Date().toLocaleString();
            arr[currentdeputility].transactionh.push({
                type: "utility",
                amount: utilityamount,
                date: now
            });
            let cardtotals = document.querySelectorAll(".am");
            cardtotals.forEach(am => {
                am.innerText = "$" + arr[currentdeputility].totalbalance;
            });

            input.value = "";
            input.placeholder = "pay successful!";
            spinutility();
        }
    }

    setTimeout(() => {
        checkingulility = false;
        input.value = "";
        input.placeholder = "enter pin code";
    }, 2000);



});


utilityform.addEventListener("keypress", (e) => {
    console.log(e);
    if (e.code === "Enter") {
        e.preventDefault();
        utilityform.requestSubmit();

    }
})
utilityicon.addEventListener("click", (e) => {
    e.preventDefault();

    utilityform.requestSubmit();

})

function spinutility() {
    setTimeout(() => {
        utilityicon.classList.remove("fa-paper-plane");

    }, 100);

    setTimeout(() => {

        utilityicon.classList.add("fa-spinner", "fa-spin");
    }, 101);

    setTimeout(() => {
        utilityicon.classList.remove("fa-spinner", "fa-spin");
        utilityicon.classList.add("fa-paper-plane");
    }, 800);

}
let transactionform = document.querySelector(".transaction-f form");
let transactionicon = document.querySelector(".transaction-f i");
let checkingtransaction = false;
let currentindectransaction = null;

document.querySelector(".show-transcation").style.display = "none";

transactionform.addEventListener("submit", (e) => {
    e.preventDefault();

    let input = e.target.elements[0];
    let value = input.value.trim();

    if (!checkingtransaction) {
        if (value === "") {
            input.placeholder = "enter the pin code";
            spintransaction();
            return;
        }

        for (let i = 0; i < value.length; i++) {
            let code = value.charCodeAt(i);
            if (code < 48 || code > 57) {
                input.value = "";
                input.placeholder = "enter the value between 0-9";
                spintransaction();
                return;
            }
        }

        let found = false;
        for (let i = 0; i < arr.length; i++) {
            if (value === String(arr[i].pin)) {
                found = true;
                currentindectransaction = i;
                spintransaction();
                document.querySelector(".show-transcation").style.display = "block";
                renderTransactions(currentindectransaction);

                let cardtotals = document.querySelectorAll(".am");
                cardtotals.forEach(am => {
                    am.innerText = "$" + arr[i].totalbalance;
                });


                input.value = "";
                input.placeholder = "successfully show transaction";
                break;
            }
        }

        if (!found) {
            input.value = "";
            input.placeholder = "your pin does not match";
            spintransaction();
            return;
        }

        checkingtransaction = true;
        
    


        setTimeout(() => {
            currentindectransaction = null;
            checkingtransaction = false;
            input.value = "";
            input.placeholder = "enter pin code";
        }, 2000);
    }
});

function renderTransactions(index) {
    let container = document.querySelector(".show-transcation");
    container.innerHTML = "";

    let userTransactions = arr[index].transactionh;
    if (!userTransactions || userTransactions.length === 0) {
        container.innerHTML = "<p>No transactions yet</p>";
        return;
    }

    userTransactions.forEach(t => {
        let p = document.createElement("p");
        p.innerHTML = `<b>${t.type}</b> $${t.amount} 
            <span style="font-size:12px; color:black">(${t.date})</span>`;
        container.appendChild(p);
    });
}

transactionform.addEventListener("keypress", (e) => {
    console.log(e);
    if (e.code === "Enter") {
        e.preventDefault();
        transactionform.requestSubmit();

    }
})
transactionicon.addEventListener("click", (e) => {
    e.preventDefault();

    transactionform.requestSubmit();

})

function spintransaction() {
    setTimeout(() => {
        transactionicon.classList.remove("fa-paper-plane");

    }, 100);

    setTimeout(() => {

        transactionicon.classList.add("fa-spinner", "fa-spin");
    }, 101);

    setTimeout(() => {
        transactionicon.classList.remove("fa-spinner", "fa-spin");
        transactionicon.classList.add("fa-paper-plane");
    }, 800);

}







let transferform = document.querySelector(".transfer-f form");
let transfericon = document.querySelector(".transfer-f i ");
let checkingtransfer = false;
let senderindex = null;
let transferamount = 0;
let recieverindex = null;

transferform.addEventListener("submit", (e) => {
    e.preventDefault();

    let input = e.target.elements[0];
    let value = input.value.trim();
    if (!checkingtransfer) {
        if (value === "") {
            input.placeholder = "enter the pin code";
            spintransfer();
        }
        for (let i = 0; i < value.length; i++) {
            let code = value.charCodeAt(i);
            if (code < 48 || code > 57) {
                valid = false;
                input.value = "";
                input.placeholder = "enter the value between 0-9";
                spintransfer();
                return;
            }
        }
        let found = false;
        for (let i = 0; i < arr.length; i++) {
            if (value === String(arr[i].pin)) {
                found = true;
                senderindex = i;
                spintransfer();
                let cardtotals = document.querySelectorAll(".am");
                cardtotals.forEach(am => {
                    am.innerText = "$" + arr[i].totalbalance;
                });
                break;
            }
        }
        if (!found) {
            input.value = "";
            input.placeholder = "your pin does not match";
            spintransfer();

            return;

        }
        checkingtransfer = true;
        input.value = "";
        input.placeholder = "enter the amount of transfer";
        return;
    }

    if (checkingtransfer == true) {
        if (transferamount == 0) {
            transferamount = Number(value);

            if (transferamount <= 0 || transferamount > arr[senderindex].totalbalance) {
                input.value = "";
                input.placeholder = "your amount is insufficient";
                transferamount = 0;
                return;
            }

            input.value = "";
            input.placeholder = "enter the transfer pin";
            spintransfer();
        }

        else if (transferamount > 0 || transferamount <= arr[senderindex].totalbalance) {
            let pinMatched = false;

            for (let i = 0; i < arr.length; i++) {
                if (value === String(arr[i].pin)) {
                    recieverindex = i;
                    arr[recieverindex].totalbalance += transferamount;
                    arr[senderindex].totalbalance -= transferamount;
                    arr[senderindex].transactionh.push({
                        type: "Transfer Sent",
                        amount: transferamount,
                        date: new Date().toLocaleString(),
                        to: arr[recieverindex].name
                    });

                    arr[recieverindex].transactionh.push({
                        type: "Transfer Received",
                        amount: transferamount,
                        date: new Date().toLocaleString(),
                        from: arr[senderindex].name
                    });

                    pinMatched = true;
                    spintransfer();
                    break;
                }
            }

            if (!pinMatched) {
                input.value = "";
                input.placeholder = "your pin is not match";
                spintransfer();
                return;
            }
            recieverindex = null;
            senderindex = null;
            transferamount = 0;
            input.value = "";
            input.placeholder = "transfer successful!";
            spintransfer();

            setTimeout(() => {
                checkingtransfer = false;
                input.value = "";
                input.placeholder = "enter pin code";
            }, 2000);
        }
    }


});



transferform.addEventListener("keypress", (e) => {
    console.log(e);
    if (e.code === "Enter") {
        e.preventDefault();
        transferform.requestSubmit();

    }
});
transfericon.addEventListener("click", () => {
    transferform.requestSubmit();

})
function spintransfer() {
    setTimeout(() => {
        transfericon.classList.remove("fa-paper-plane");

    }, 100);

    setTimeout(() => {

        transfericon.classList.add("fa-spinner", "fa-spin");
    }, 101);

    setTimeout(() => {
        transfericon.classList.remove("fa-spinner", "fa-spin");
        transfericon.classList.add("fa-paper-plane");
    }, 800);

}

function spinwith() {
    setTimeout(() => {
        transfericon.classList.remove("fa-paper-plane");

    }, 100);

    setTimeout(() => {

        transfericon.classList.add("fa-spinner", "fa-spin");
    }, 101);

    setTimeout(() => {
        transfericon.classList.remove("fa-spinner", "fa-spin");
        transfericon.classList.add("fa-paper-plane");
    }, 800);

}




function spin() {
    setTimeout(() => {
        depicon.classList.remove("fa-paper-plane");

    }, 100);

    setTimeout(() => {

        depicon.classList.add("fa-spinner", "fa-spin");
    }, 101);

    setTimeout(() => {
        depicon.classList.remove("fa-spinner", "fa-spin");
        depicon.classList.add("fa-paper-plane");
    }, 800);
}





function showpage(page) {
    document.querySelectorAll(".page").forEach(element => {

        element.style.display = "none";
    });
    document.querySelector("." + page).style.display = "block";
}
window.onload = () => {
    document.querySelector(".landing-page").style.display = "block";

}
document.querySelector(".landingbtn1").addEventListener("click", () => {
    showpage("two");

}
)
document.querySelector(".landingbtn2").addEventListener("click", () => {
    signup.elements[0].value = "";
    signup.elements[1].value = "";
    document.querySelector(".next").style.display = "none";
    document.querySelector(".para-sign").innerHTML = "";
    showpage("signup-page");

}
)
document.querySelectorAll(".two-deposit").forEach(element => {
    element.addEventListener("click", () => {
        document.querySelector(".deposit-am").innerText = "";
        showpage("three-deposit");
    });
});


document.querySelectorAll(".two-widthdraw").forEach(element => {
    element.addEventListener("click", () => {
        document.querySelector(".width-am").innerText = "";

        showpage("four-withdraw ");
    });
});


document.querySelectorAll(".tow-ulitlity").forEach(element => {
    element.addEventListener("click", () => {
        document.querySelector(".utility-am").innerText = "";

        showpage("seven-utility ");
    });
});

document.querySelectorAll(".two-home").forEach(element => {
    element.addEventListener("click", () => {
        showpage("landing-page");
    });
});

document.querySelectorAll(".two-traction").forEach(element => {
    element.addEventListener("click", () => {

        showpage("six-transaction");
    });
});

document.querySelectorAll(".two-transfer").forEach(element => {
    element.addEventListener("click", () => {
        document.querySelector(".transfer-am").innerText = "";

        showpage("fifth-transfer");
    });
});


