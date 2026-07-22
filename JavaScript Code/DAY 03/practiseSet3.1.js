let fn=prompt("ENTER YOUR FULLNAME...");
fn.trim();
let start="@";
let concatination=start.concat(fn);
let length=concatination.length;
let final=concatination.concat(length);

console.log("YOUR USERNAME IS...",final);
