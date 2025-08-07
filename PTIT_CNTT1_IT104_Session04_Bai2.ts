let average: number[] = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
let sum: number = 0;
for (let i = 0; i < average.length; i++) {
    sum += average[i];
}
let averageScore: number = sum / average.length;
console.log("Điểm trung bình: " + averageScore.toFixed(2));
