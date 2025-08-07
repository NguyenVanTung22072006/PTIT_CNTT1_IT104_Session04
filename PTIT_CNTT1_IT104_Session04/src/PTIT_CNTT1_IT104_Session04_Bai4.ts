function printID(id: string | number){
    if (typeof id === 'string') {
        console.log(id.length + " kí tự");
    } else {
        if (id % 2 === 0) {
            console.log("Đây là số chẵn");
        } else {
            console.log("Đây là số lẻ");
        }
    }
}
printID("PTIT");
printID(12345);
printID(67890);
printID("Hello World");
printID(42);