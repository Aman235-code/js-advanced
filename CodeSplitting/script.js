const btn = document.querySelector("button");
btn.addEventListener("click", async function(){
    let heavyfunc = await import("./heavy.js")
    heavyfunc.veryheavy()
})