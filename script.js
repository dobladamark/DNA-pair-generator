function pairElement(str) {
const pairs = [];

for (let i = 0; i < str.length; i++) {
    let currentBase = str[i];
    
    if (currentBase === "A") {
        pairs.push(["A", "T"]);
    } else if (currentBase === "T") {
        pairs.push(["T", "A"]);
    } else if (currentBase === "C") {
        pairs.push(["C", "G"]);
    } else if (currentBase === "G") {
        pairs.push(["G", "C"]);
    }
    
     
}
    return pairs;
    
}
console.log(pairElement("ATCGA"));
