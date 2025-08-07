"use strict";
const printStaffInfo = (staff) => {
    console.log(`Nhân viên: ${staff.name} (${staff.age} tuổi), Mã nhân viên: ${staff.employeeId} - Phòng: ${staff.department}`);
};
const member = {
    name: "Nguyen Van A",
    age: 28,
    employeeId: "EMP001",
    department: "Kế toán"
};
printStaffInfo(member);
