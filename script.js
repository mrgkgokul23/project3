console.log ("External script");
const total=()=>{
let mark1=Number(document.getElementById("mark1").value);
let mark2=Number(document.getElementById("mark2").value);
let mark3=Number(document.getElementById("mark3").value);
let mark4=Number(document.getElementById("mark4").value);
let mark5=Number(document.getElementById("mark5").value);
document.getElementById("demo").innerHTML=mark1+mark2+mark3+mark4+mark5;
}
const average=()=>{
let mark1=Number(document.getElementById("mark1").value);
let mark2=Number(document.getElementById("mark2").value);
let mark3=Number(document.getElementById("mark3").value);
let mark4=Number(document.getElementById("mark4").value);
let mark5=Number(document.getElementById("mark5").value);
document.getElementById("demo").innerHTML=(mark1+mark2+mark3+mark4+mark5)/5;
}
const result=()=>{
    let total=Number(document.getElementById("demo").innerHTML);
    if (total>=30){
        document.getElementById("demo").innerHTML="Pass";
    }
else{
        document.getElementById("demo").innerHTML="fail";
    }
}