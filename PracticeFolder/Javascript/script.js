console.log("SumofArray");

let arr = [10,20,30,40];
function calculateTotal(){

    let sum=0;

    for(let i =0; i<arr.length; i++)
    {
        sum += arr[i]
    }

    return sum;
}

let arraysum = calculateTotal();

console.log(arraysum);

console.log("Even number SUM");

let arr2 = [10,21,30,40];
function calculateEvenSum()
{
     
    let Evensum=0;
     
    for(let i =0; i<arr2.length; i++)
    {
        if(arr2[i]%2==0)
        {
             Evensum += arr2[i]
        }
        
    }
    return Evensum;

}

let EvenNoSum=calculateEvenSum();
console.log(EvenNoSum+" ");
