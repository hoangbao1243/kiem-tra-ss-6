let prices = [100, 200, 300, 400];
let result = "";
result += "Duyệt bằng for và of:";
for (let value of prices) {
    result += value + "\n";
}
result += "Duyệt bằng for và in";
for (let index in prices) {
    result += index + "\n";
}

let sum = 0;
for (let i = 0; i < prices.length; i++) {
    if (i % 2 === 0) {
        sum += prices[i];
    }
}
result += "\nTổng các phần tử ở index chẵn: " + sum;
document.getElementById("output").textContent = result;
