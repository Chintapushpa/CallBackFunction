function greet(name,Callback){
    console.log("hello" +name);
    Callback();
}
function sayBye(){
    console.log("GoodBye!");
}
greet("pushpa",sayBye);