console.log("welcome js variables & values");
//print first 5 numbers using loop
for(var i=1;i<=5;i++){
console.log(i)
}
console.log(`value of i after loop ${i}`);

for(let j=1;j<=5;j++){
    console.log(j)
    }
// console.log(`value of j after loop ${j}`);

let x=10               //number
console.log(x)

x="ABC"           //string
console.log(x)

x=true           //boolean
console.log(x)

// define or declare a named function
function display(){
    console.log("nriit guntur")
}

//invoke or call a function
display();

x=display;   //function
console.log(x)
x()

// annonimous function- a function without name
let f=function(){
    return "PUNE"
}
console.log(f)
console.log(f())

// javascript object notification (JSON) syntax:{key name:value, key name:value,....}
x={"stdname" :"ravi", "stdnumber":101,}   //object
console.log(x)
console.log(x.stdname)
console.log(x.stdnumber)
