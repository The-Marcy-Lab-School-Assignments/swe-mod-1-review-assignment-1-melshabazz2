/* 
Analyze the following code. Explain what happens when the function is called. Then, identify the bug and fix it.

<Your explanation goes here>
Being that grape is not in the items array, indexOf returns the value -1 and assigning it to index.
The splice method will now look at index as -1: arr.splice(-1, 1). it then removes 1 element starting from the end of the array which will remove orange.
The function will then return the modified version of items array: ["apple", "banana"].

*/
const findAndRemove = (arr, target) => {
  const index = arr.indexOf(target);
  if (index > -1) {
    arr.splice(index, 1);
  }
  return arr;
}
const items = ["apple", "banana", "orange"];
findAndRemove(items, "grape");
console.log(items); // This should print ["apple", "banana", "orange"]
