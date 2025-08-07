type Student = {
name: string;
age: number;
email: string;
}
const student: Student[] = [
    { 
        name: "Nguyen Van A",
        age: 20, 
        email: "nguyenvana@gmail.com" 
    }
];

console.log("Tên tôi là " + student[0].name, ", tôi " + student[0].age, "tuổi và email của tôi là: " + student[0].email);
