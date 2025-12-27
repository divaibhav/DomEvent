function doSomething(){
    document.getElementById("btn").style.backgroundColor="red";
    console.log("checking");
    
    
}

let myButton = document.getElementById("btn");
let counter = 0;
myButton.addEventListener("click", (e)=>{
    const myDiv = document.getElementById("hide");
    if(myDiv.style.display == "none"){
        myDiv.style.display = "block";
    }
    else{
        myDiv.style.display = "none";
    }
    if(counter == 1)
    e.stopImmediatePropagation();
}
);

//add another listener which will change the button text to show or hide
myButton.addEventListener("click", (e)=>{
    if(myButton.textContent == "Show"){
        myButton.textContent = "Hide"
    }else{
        myButton.textContent = "Show";
    }
    counter = 1;
}
);


// Click count
// show the ) count a paragraph on page, update it on each click