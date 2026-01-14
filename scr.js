console.log("this is a second tutorial");
console.log("we are lerning js file scripting");

var a=4;
var b="anuj";
var c="mns";

console.log(a+b+c);
console.log(typeof a,typeof b,typeof c);

//not valid

var a=9;
{
    var a=54;   //var is a global scope
    console.log(a);
}
console.log(a);



let d=64;
{
    let d=100;  //let is block scope
    console.log(d);
}
console.log(d);


let x="anuj";
let y=55;
let z=3.14;
const g=true;
let q=undefined;
let r=null;   //type of null is object

console.log(x,y,z,g,q,r);
console.log(typeof x,typeof y,typeof z,typeof g,typeof q,typeof r);

//object in the js key-value pair

let obj={
    "name":"raj",
    "age":55,
  }

  console.log(o);
  o.salary="50 crores";
  o.name ="rahul";
  console .log(o);
  o.salary="80 crores";
  console.log(0);
  o.age=55;
  console.log(o);
