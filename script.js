let ctr = 0;

function callback(){
    document.querySelector("h2").innerHTML = ctr;
    ctr++;
}

setInterval(callback,1000);