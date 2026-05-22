//Arrays
let movies=["Varanasi", "Spirit", "Dragon", "Peddi"];
for(let i=0; i<movies.length; i++){
    console.log(movies[i]);
}

let marks=[95, 40, 70, 20];
for(i=0; i<marks.length; i++){
    if(marks<35){
        console.log("Pass");
    }
    else{
        console.log("fail");
    }
}

//Object
let student={
    name:"Vikas",
    age:21,
    course:"B.tech"
}
console.log(student.name);
let mobile={
    brand:"Oppo",
    model:"A9 2020",
    price:15000
}
console.log(mobile.brand);
console.log(mobile.price);

let player={
    name:"KL Rahul",
    runs:152,
    team:"DC"
}
if(player.runs>100){
    console.log("Century");
}
else{
    console.log("Well Played");
}

let movie=[
   {
    name:"pokiri",
    hero:"Mahesh babu",
    rating:8.5
   },
   {
    name:"Darling",
    hero:"Prabhas",
    rating:7.9
   },
   {
    name:"ROBO",
    hero:"Rajini kanth",
    rating:9.0
   }
]

for(let i=0; i<movie.length; i++) {
    if(movie[i].rating>8){
        console.log(movie[i].name+" is Blockbuster")
    }
}