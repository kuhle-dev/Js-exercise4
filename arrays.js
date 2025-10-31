colors = [];
colors.push('Black', 'blue', 'white');

console.log(colors);

numbers = [7, 11, 10, 100, 17];
// I removed the last color from the colors array
color_update = colors.pop();
// I printed the the updated colurs here
console.log(colors);
// I printed the removed color here
console.log(color_update);
// I added a new color at the beginning of the array
colors.unshift('red');

console.log(colors);

// to print the length of both arrys

console.log(colors.length);
console.log(numbers.length);