/** Problem -01 ( Divide the Asset ) */
var area = 15;
var divideAssets = area / 2;
console.log(divideAssets);


/** Problem -02 ( Cycle or Laptop ) */
var money = 25000;

if (money >= 25000) {
    console.log('Laptop');

}
else if (money >= 10000) {
    console.log('Cycle');

}
else {
    console.log('Chocolate');

}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;


if (lastDay >= 3 && lastDay <= 30) {

    for (var i = 1; i <= lastDay; i++) {

        if (i % 3 === 0) {
            console.log(i + ' - ' + 'medicine');

        }
        else {
            console.log(i + ' - ' + 'rest');

        }

    }
}


/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";

var fileType = fileName.slice(fileName.lastIndexOf('.'));

if (fileName[0] === '#' || fileType === '.pdf' || fileType === '.docx') {
    console.log('Store');

} else {
    console.log('Delete');

}



/** Problem 05 - ( PH Email Generator )  */
var student = { name: "mewo", roll: 96, department: "cse" };


console.log(student.name + student.roll + '.' + student.department + '@ph.ac.bd');


/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;

if (startingSalary > 0 && startingSalary < 10000000 && experience > 0 && experience <= 50) {

    var recentSalary = startingSalary;
    for (var i = 1; i <= experience; i++) {
        recentSalary = recentSalary + (recentSalary * 5) / 100;

    }

}
console.log(recentSalary.toFixed(2));





