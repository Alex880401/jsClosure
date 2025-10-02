function customCounter(count, step) {
    return function() {
        //debugger
        return count = count + step;
    };
}; 

const counter = customCounter(1, 5);

console.log(counter()); 
console.log(counter()); 
console.log(counter()); 
console.log(counter()); 
console.log(counter()); 

