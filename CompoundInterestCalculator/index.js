const pam=document.getElementById("pam");
const ir=document.getElementById("ir");
const y=document.getElementById("y");
const mySub=document.getElementById("mySub");
const tot=document.getElementById("tot");
const clock=document.getElementById("clock");

mySub.onclick=function(){
    let pri=pam.value;
    let r=ir.value;
    let year=y.value;
    pri=Number(pri);
    r=Number(r);
    year=Number(year);  

    let ans;
    ans=pri*(Math.pow((1+r/100),year));
    ans=ans.toFixed(2);
    tot.textContent=`$${ans}`;
}

function time()
{
    const date =new Date();
    const hours=date.getHours().toString().padStart(2,0);
    const minutes=date.getMinutes().toString().padStart(2,0);
    const seconds=date.getSeconds().toString().padStart(2,0);
    let t=`${hours}:${minutes}:${seconds}`;
    clock.textContent=t;
}
time();
setInterval(time,1000);
