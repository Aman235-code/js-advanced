// Design Patterns

// Module Pattern
// A design pattern in which we write the the code inside the Self Executing function (IIFE) 
// so that both the variables and functions can be private.

// we can return only those things that we need to use it outside

// Main benifit is data hiding (encapsulation) and clean structure so that the it'll help in code secure 
//  reusable and managable 

// iife - immediately invoked function expressions

// let fnc = (function () {
//     return 12;
// })();
// console.log(fnc) // 12

// let Bank = (function () {
//     let bankBalance = 12000; // private
//     function checkBalance() {
//         console.log(bankBalance)
//     }
//     function setBalance(val) {
//         bankBalance = val;
//     }
//     function withDraw(val) {
//         if (val < bankBalance) {
//             bankBalance -= val;
//             console.log(bankBalance)
//         }
//     }

//     return {
//         checkBalance,
//         setBalance,
//         withDraw
//     }
// })();

// checkBalance() // error (Not defined) because add var and methods inside iife -> Private
// console.log(Bank)
// Bank.checkBalance() // 12000
// Bank.setBalance(15000)
// Bank.checkBalance() // 15000
// Bank.withDraw(12000) // 3000 

// Revealing Module Pattern 
// we can return obj in any name, just write any name before colon(:)

let Bank = (function () {
    let bankBalance = 12000; // private
    function checkBalance() {
        console.log(bankBalance)
    }
    function setBalance(val) {
        bankBalance = val;
    }
    function withDraw(val) {
        if (val < bankBalance) {
            bankBalance -= val;
            console.log(bankBalance)
        }
    }

    return {
        check: checkBalance,
        set: setBalance,
        draw: withDraw
    }
})();

Bank.check()