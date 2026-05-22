function changeText(){
   document.getElementById("title").innerHTML="Welcome Vikas";
         document.getElementById("title").style.fontSize="50px";
   document.getElementById("title").style.display = "none";
}

function changetext(){
   document.getElementById("sub").innerHTML="Submitted the form";
   document.body.style.backgroundColor="yellow";
}

function changeColor() {
   document.getElementById("developer").style.color="red";
}

function changecolor(){
   document.getElementById("myport").style.color="blue";
      document.getElementById("myport").style.fontSize="50px";

}

function showName(){
   let name =document.getElementById("username").value;
   document.getElementById("result").innerHTML = "Welcome " + name;
}