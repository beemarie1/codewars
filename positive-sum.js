//https://www.codewars.com/kata/5715eaedb436cf5606000381

Example:
[1, -4, 7, 12] => 1 + 7 + 12 = 20


function positiveSum(arr) {
//only pos nums
  let nums = arr.filter(n => n > 0)  
//return sum of pos nums
  return nums.reduce((acc, c) => acc + c, 0) 
}
