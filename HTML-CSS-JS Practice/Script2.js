//decision making
let age=21;
if(age<=18){
    console.log("Minor");
}
else{
    console.log("Adult");
}

let temperature=35;
if (temperature>40){
    console.log("Very Hot");
}
else if(temperature>30){
    console.log("Hot");
}
else if(temperature>20){
    console.log("Normal");
}
else{
    console.log("Cold");
}

//Login password

let password=true
if(password=true){
    console.log("Login succesfull");
}
else{
    console.log("Wrong password");
}
//For and While Loops

for(let i=1; i<=10; i++){
    console.log(i);
}

for(let i=10; i>=1; i--){
    console.log(i);
}

//Even
for(let i=2; i<=15; i+=2){
    console.log(i);
}
for(let i=14; i>=2; i-=2){
    console.log(i);
}

//Odd
for(let i=1; i<=15; i+=2){
    console.log(i);
}
for(let i=15; i>=1; i-=2){
    console.log(i);
}
for(let over=1; over<=20; over++){
   console.log("Over " + over);
}for(let student=1; student<=3; student++){

   console.log("Attendance Marked");

}
for(let ad=1; ad<=4; ad++){

   console.log("Showing Ad");

}

//Functions
function greet(){
    console.log("Hello :)")
}
greet();

//Functions with parameters
function welcome(name){
    console.log("Welcome " + name +" :)");
}
welcome("Vikas");
welcome("Rahul");

//Examples
function showScore(runs){
    if (runs>=100) {
        console.log("Century");
    }            
    else {
        console.log("Good innings");
    }       
}
showScore(109);

function checkBattery(battery){
    if (battery<20){
       console.log("Charge phone");
    }
    else {
        console.log("Battery OK");
    }
}
checkBattery(19);

function checkResult(result){
    if (result>35){
       console.log("Pass");
    }
    else {
        console.log("Fail");
    }
}
checkResult(45);

function checkPassword(password){
    if(password=="vikas1234"){
       console.log(" Login Success");
    }
    else {
        console.log("Wrong Password");
    }
}
checkPassword("vikas1224");

function showOver(over){
    for(let i=1; i<=over; i++) {
    console.log("Over"+ i);
    }
}
showOver(5);
