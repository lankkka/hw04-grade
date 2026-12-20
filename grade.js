// grade.js - grade for a score from 0 to 100 


const score = 87;
let grade;


if (score < 0 || score > 100 || Number.isNaN(score)) {
  grade = "Invalid";
} else if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}


const status = score >= 51 && score <= 100 ? "passed" : "not passed";


console.log(`Score: ${score} | Grade: ${grade} | Status: ${status}`);


switch (grade) {
  case "A":
    console.log("შესანიშნავი შედეგია! უმაღლესი შეფასება.");
    break;
  case "B":
    console.log("ძალიან კარგია! მცირედი დაგაკლდა უმაღლეს ქულამდე.");
    break;
  case "C":
    console.log("კარგი შედეგია, სტაბილური ცოდნა.");
    break;
  case "D":
    console.log("დამაკმაყოფილებელია, თუმცა მეტი ვარჯიში გჭირდება.");
    break;
  case "E":
    console.log("საკმარისია — გამოცდა მინიმალური ზღვრით ჩააბარე.");
    break;
  case "F":
    console.log("სამწუხაროდ, ქულა არასაკმარისია. სცადე თავიდან.");
    break;
  default:
    console.log("არასწორი ქულა! შეიყვანე რიცხვი 0-დან 100-მდე.");
    break;
}