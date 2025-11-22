// Different codes for DOM and Logic 
// Separation of concerns

// const btn = document.querySelector("button")
// const ul = document.querySelector("ul")

// function add(num1, num2){
//     return num1+num2
// }

// btn.addEventListener("click", function(){
//     const num1 = Math.floor(Math.random()* 10)
//     const num2 = Math.floor(Math.random()* 10)
//     let res = add(num1, num2)
//     let li = document.createElement("li")
//     li.textContent = res;
//     ul.appendChild(li)
// });

// custom utilities 
// map -> iterate over an array & each and element of array comes under this func and returns a new
// array 
const arr = [1,2,3,4,5]

function myMap(arr, callback){
    let newArr = [];
    for(let i=0;i<arr.length; i++){
        newArr.push(callback(arr[i], i, arr))
    }
    return newArr
}

let res = myMap(arr,function(val){
    return val + 2
})

// console.log(res)