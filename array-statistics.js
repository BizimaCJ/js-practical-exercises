/*You are given an array of numbers. Your task is to implement a function called arrayStats that returns an object containing various statistics about the array.

The returned object should have the following properties:
sum: The sum of all numbers in the array.
average: The average of all numbers in the array (rounded to two decimal places).
min: The minimum value in the array.
max: The maximum value in the array.

Example:
arrayStats([1, 2, 3, 4, 5]); // should return { sum: 15, average: 3.00, min: 1, max: 5 }

*/

function arrayStats (array) {
	let sum = array.reduce( (acc, curr) => acc + curr, 0 );
	let average = (sum/(array.length)).toFixed(2);

	let min = Math.min(...array);
	let max = Math.max(...array);

	let object = {
		sum:`${sum}`,
		average: `${average}`,
		min: `${min}`,
		max: `${max}`
	};

	return object;
	
}

console.log(arrayStats([1,2,3,4,5]));
