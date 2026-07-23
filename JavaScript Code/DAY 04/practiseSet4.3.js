let companies=["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];

console.log(companies.shift());
companies.splice(2,1,"Ola");
console.log(companies.splice(0,6,"Ola"));

console.log(companies.push("Amazon"));
console.log(companies);