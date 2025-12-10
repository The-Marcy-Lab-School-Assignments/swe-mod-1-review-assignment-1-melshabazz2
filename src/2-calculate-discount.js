/* 
Analyze the following code. Identify the bug and fix it. Then, below, explain what the bug was using scope terminology.

<Your analysis goes here>
The bug was a reference error, discountRate was only declared within the if else blocks, making it block scoped, which means it only exist within the curly braces of that block. To fix it we must declare discountRate in the parent scope and assign its values within the if else blocks.
*/
const calculateDiscount = (price) => {
  let discountRate
  if (price > 100) {
    discountRate = 0.1;
  } else {
    discountRate = 0.05;
  }

  const discount = price * discountRate;
  return price - discount;
}

console.log(calculateDiscount(150)); // This should print 135
