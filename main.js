let sallery = [25000, 30000, 35000, 40000, 45000];
let addamount = +prompt("Enter the discount amount: ");
let arr = sallery.map(sallery => sallery - addamount);
console.log(`${arr}`);
