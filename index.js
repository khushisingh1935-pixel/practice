//ERROR: an object that is created  to represented a problem that occurs often with user input or establishing a network 
// try{ } = Encloses code that might potentially cause an error
// catch(){ } = Catch and handle any errors thrown from try{}
//finally { } = (optional) Always executes. Used mostly for clean ups. 

try{
    const dividend = Number(window.prompt("Enter a dividend : "));
    const divisor = Number(window.prompt("Enter a divisor"));
    if(divisor == 0){
        throw new Error("You cant divide by zero!");
    } 
    if(isNaN(dividend) || isNaN(divisor)){
        throw new Error("Values must be a number! ");
    }
    const result = divident / divisor;
    console.log(results);
}
catch(error){
    console.error(error);
}
console.log("You have reached the end!");