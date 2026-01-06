// Write a program that prints all the male people’s first name given a complex object

const allUser = [{
    firstName: "Arijit",
    gender: "male"
},{
    firstName: "Sonia",
    gender: "female"
},{
    firstName: "Harkirat",
    gender: "male"
}]
for(let i =0 ;i<allUser.length ; i++){
    if(allUser[i]["gender"]=="male"){
        console.log(allUser[i]["firstName"]);
    }
}