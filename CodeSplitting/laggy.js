// const ul = document.querySelector("ul");

// for(let i=0;i< 100; i++){
//     const li = document.createElement("li");
//     li.textContent = i;
//     ul.appendChild(li)
// }

// better way
// const ul = document.querySelector("ul");
// const space = document.createDocumentFragment();
// for(let i=0;i< 100; i++){
//     const li = document.createElement("li");
//     li.textContent = i;
//     space.appendChild(li)
// }
// ul.appendChild(space)

// memry leaks 
let count = 0
const int = setInterval(()=>{
    if(count < 10){
        count++;
        console.log(count)
    }
    else{
        clearInterval(int)
    }
}, 1000)