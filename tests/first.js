// write a program prints all the enen numbers in an array 

const ages = [21, 22, 23, 24, 25, 26, 27, 28, 29, 30 , 102];
const numberOfAges = ages.length;

for (i = 0; i < numberOfAges; i++) {
    if (ages[i] % 2 == 0) {
        console.log(ages[i])
    }
}