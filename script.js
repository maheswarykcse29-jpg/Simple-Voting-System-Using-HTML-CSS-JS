let votes = {
Python:0,
Java:0,
"C++":0
};
function vote(option)
{
votes[option]++;
document.getElementById("python").innerText = votes["Python"];
document.getElementById("java").innerText = votes["Java"];
document.getElementById("cpp").innerText = votes["C++"];
let total = votes["Python"] + votes["Java"] + votes["C++"];
document.getElementById("total").innerText = total;
document.getElementById("msg").innerText="Thanks for voting!";
}