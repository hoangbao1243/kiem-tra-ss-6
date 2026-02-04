let str = " Quý, Nam, Hùng, Nam";
let students = str.split(",");
let reversedStudents = [students].reverse();
let result = "" ;
result += " Mảng students:" + students.join();
result += " Mảng sau khi đảo ngược là : " + reversedStudents.join() ;
if(students.includes("Lan")){
    result += " Tên lan tồn tại trong mảng";
} else {
    result += "Tên lan không tồn tại trong mangr"
}
    result += " Vị trí đầu tiên của tên nam " + students.indexOf("nam");
    result = document.getElementById("output").textContent;

    