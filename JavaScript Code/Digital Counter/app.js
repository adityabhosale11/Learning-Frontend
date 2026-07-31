let count=0;

let display=document.querySelector("#display");

let dec=document.querySelector("#dec");
dec.addEventListener("click",()=>{
    if(count==0){
        console.log("No Decrement");
    }
    else{
        count--;
    console.log(count);
    display.innerText=count;
    }
})

let inc=document.querySelector("#inc");
inc.addEventListener("click",()=>{
    count++;
    console.log(count);
    display.innerText=count;
})

let reset=document.querySelector("#reset");
reset.addEventListener("click",()=>{
    count=0;
    display.innerText="0";
})