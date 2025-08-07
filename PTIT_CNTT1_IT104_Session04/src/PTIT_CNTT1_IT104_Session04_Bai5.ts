type Person = {
    name: string;
    age: number;
};
type Employee = {
    employeeId: string;
    department: string;
};
type StaffMember = Person & Employee;

const printStaffInfo = (staff: StaffMember): void => {
    console.log(`Nhân viên: ${staff.name} (${staff.age} tuổi), Mã nhân viên: ${staff.employeeId} - Phòng: ${staff.department}`);
};

const member: StaffMember = {
    name: "Nguyen Van A",
    age: 28,
    employeeId: "EMP001",
    department: "Kế toán"
};
printStaffInfo(member);