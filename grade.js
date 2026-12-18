//ეს პროგრამა იღებს ქულას 0-დან 100-მდე და ბეჭდავს შეფასებას, ჩააბარა თუ არა სტუდენტმა, და მოკლე შეტყობინებას.
const score = 91;

let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 71) {
  grade = "B";
} else if (score >= 51) {
  grade = "C";
} else {
  grade = "F";
}

// ternary-ით ვანიჭებთ სიტყვა "passed" ან "not passed" (გამსვლელი ქულა 51).
const status = score >= 51 ? "passed" : "not passed";

// შეფასების ასოზე switch-ით ვბეჭდავთ მოკლე შეტყობინებას , ყველა case-ში break-ით და default-ით.
switch (grade) {
  case "A":
    console.log("შესანიშნავი შედეგია");
    break;
  case "B":
    console.log("კარგი შედეგია");
    break;
  case "C":
    console.log("დამაკმაყოფილებელი შედეგია");
    break;
  case "F":
    console.log("საჭიროებს მეტ მომზადებას");
    break;
  default:
    console.log("უცნობი შეფასება");
    break;
}

console.log(`ქულა: ${score} | შეფასება: ${grade} | სტატუსი: ${status}`);


