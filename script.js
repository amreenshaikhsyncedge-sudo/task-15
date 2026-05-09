// let varName = 12;
// let varArr = [1,2,3,4,5];
// console.log(varArr);

// let students = ['Abc', 'xyz' , 'qrs'];


//dmy array
const mainArray = [23,22,45,67,81];
//finding max number in an array


function findMax (arr){
    let max = arr[0];
    for(let i=0 ; i<arr.length  ; i++){
        if(arr[i] > max){
            max = arr[i];
        }
    }
    return max;
}

console.log("array", mainArray);
console.log("Max:", findMax(mainArray));

//sum of all number in array 
function sumOfAll (arr){
    let total = 0;
    arr.forEach(num => {
        total = total + num;

    });
    return total;
}
console.log("sum of all", sumOfAll(mainArray));


//finding total odd number in array

function countOdds (arr){
    let count = 0;
    for(let j = 0; j < arr.length ; j++){
        if ( arr[j] % 2 !== 0){
            count++;
        }
    }
    return count;
}

console.log("the total odd Number :", countOdds(mainArray));


