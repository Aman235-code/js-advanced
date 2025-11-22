// Call Stack (Execution Stack)

// JS is Single threaded -> one time one thing working upon ( Synchronous)
// when u call the function -> it'll go to the top of the stack 
// when the function comletes it'll go out of the stack (it'll be popped)

// function a(){
//     console.log("a")
// }

// function b(){
//     a()
//     console.log("b")
// }

// function c(){
//     b()
//     console.log("c")
// }

// c();

// web apis'
// console, settimeout, setinterval alert prompt -> not the part of js
// features provided by the browsers not js
// window

// Event Loop 
// 2 tasks -> sync and async 
// one by one -> sync,
// web api - callback queue/ task queue -> even loop -> call stack
// setTimeout(function(){console.log("fhola1")},1000)
// setTimeout(function(){console.log("fhola2")},1200)
// setTimeout(function(){console.log("fhola3")},400)
// setTimeout(function(){console.log("fhola4")},4000)