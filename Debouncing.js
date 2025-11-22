// Whenever u r doing any action and you dont want nothing to happen on every action,
// whenever there is a specific gap in ur action(u r inactive) then perform that action.

// function debounce(fn, delay){
//     let timer;
//     return function(...args){
//         clearInterval(timer)
//         timer = setTimeout(function(){
//             fn(...args)
//         }, delay)
//     };
// }

// document.querySelector("input").addEventListener("input",debounce(function(){
//     console.log("hola")
// }, 1000))

// function debounce(fnc, delay){
//     let timer;
//     return function(...args){
//         clearInterval(timer);
//         console.log(timer)
//         timer = setTimeout(()=>{
//             fnc(...args)
//         }, delay);
//         console.log(timer)
//     }
// }

// let input = document.querySelector("input")
// input.addEventListener("input", debounce(function(){
//     console.log("hey")
// }, 2000))

// throttle -> actions ran during intervals, if there's an action on user side and you 
// have defined an interval, then that event ran during that interval

// function throttle(fnc, delay){
//     let timer=0;
//     return function (...args){
//         let now = Date.now();
//         if(now - timer >= delay){
//             timer = now
//             fnc(...args)
//         }
//     }
// }

// let input = document.querySelector("input")
// input.addEventListener("input", throttle(function(){
//     console.log("hey")
// }, 2000))