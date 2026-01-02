/*console.log("Hello world")
alert("good morning")
document.write("welcome to javascript")*/
const pi=3.14
console.log(typeof(pi))/*tell datatype of variable in js all o like decimal float etc all are number*/
console.log(pi)
var myName
nyName="Alice"
let profession="Trainer"
profession="FSD"
/*we cannot redeclare let only we can reassign*/
console.log(profession)
console.log(100/4)
console.log(10%5)
console.log(2**5)
let a=3
a+=3
let b=10
b*=5
console.log(b)
let flag1=true
let flag2=false
console.log(flag1||flag2)
console.log(flag1&&flag2)
console.log(!flag1)
console.log(flag1==flag2)
let c=10
let d="10"
console.log(c==d)//will be true as it is compairing only the value
console.log(c===d) //will compare value and type
console.log(c>=dispatchEvent)
console.log((flag1!=flag2)||(2==3))
let x=10
let y=20
if(x>y)
{
    console.log(`${x} is greater than ${y}`)
}
else if(x<y)
{
    console.log(`${y} is greater than ${x}`)
}
else{
    console.log(`${x} is equal to ${y}`)
}
let time=new Date().getHours()
if(time<12)
{
    console.log("Good Morning")
}
else if(time==12 && time <15)
{
    console.log("good afternoon")
}
else{
    console.log("good eveneing")
}
/*function sumEven(n){
let sum=0
for(let i=0;i<=n;i++){
    if(i%2==0)
    {
        sum+=i
    }
}
return sum
}
let output=sumEven(10)
console.log(output)
/*or let n=50 then sumEven(n)*/
//objects in js are given in curly bracket*/
let student={
    name:"Alice",
    age:22,
    hobby:"singing"
}
console.log(student)
console.log(student.name)
//arrays
let seasons=['winter','summer','rainy','autumn','spring','monsoon']
console.log(seasons)

console.log(seasons.length)
console.log(seasons[1])//give summer
for(let i=0;i<seasons.length;i++)
{
    console.log(seasons[i])
}
let age=20
function rightToVote()
{
    let ans
    if(age<18)
    {
        console.log("no")
    }
    else
    {
        console.log("yes");
    }
}
let out=rightToVote()
console.log(out)
const employee=[
    {name:"Jake",age:28},
    {name:"Alice",age:26},
    {name:"Jame",age:29}
]
//forEach

const display=(val)=>{
    console.log(val)
}
employee.forEach(display)
let numbers=[10,20,30,40,50]
numbers.forEach(seen)
function seen(val){
    console.log(val+5 )
}
//arrow function
const add=(a,b)=>
     a+b
console.log(add(5,10));

const adding=(n)=>
{
sum=0
for(let i=0;i<=10;i++){
    if(i%2==0)
    {
        sum+=i
    }
}
}
let n=30
const no=adding(n)
console.log(no)
const output=document.querySelector("#output")
output.textContent="hello rit"
function displayDate(){
    document.getElementById("demo").innerHTML=getDate()
}

const abs=document.getElementsByClassName("intro");
      document.getElementById("demo").innerHTML='the first paragraph with class into is '+ x[0].innerHTML;
      