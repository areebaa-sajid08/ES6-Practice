//var: (old way, we should avoid it);
//let: (modren way and recommended);
//const: (can not change value);

// Syntex of variables are also same only we can change the name;


// var mai hum baad mai bhiuski values ko change kr sakty hai ya hum aisey bhi kr sakty hai ky variable declare kr dia usko inatialize baad mai bhi kr sakty hai.
var firstName;
firstName = "AREEBA"
console.log(firstName);
firstName = "MUBASHRA"
console.log(firstName);

// var mai yeh problem thi ky hum same name ky variables bana rahy thy to wo pehly waly variables ko overwrite kr rahy thy,
var firstName = "SOHA ALI"
console.log(firstName);


// let mai bhi hum variable ko declare kr ky baad mai inatialize kr sakty hai yah baad mai bhi uski values ko change kr sakty hai.
let lastName;
lastName = "SAJID"
console.log(lastName);
lastName = "M.SAJID"
console.log(lastName);


// lekin jub let aya to us mai yeh problem solve ho gai agr hum by mistake same name ky variables bana dety hai to console mai yeh error aa jata hai 
//"Identifier 'lastName' has already been declared"
// let lastName = "MALIHA"


// In const the color variable is change;
// lekin const mai hum ny jaisy hi variable declare karny ky sath hi usy initialize karna hai warna error aa jaye ga or hum const waly variables ki values bhi change nhi kr sakty
const fullName = `${firstName} ${lastName}`;
console.log(fullName);
// fullName = "AREEBA SAJID"