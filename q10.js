function gradeScore(score) {
  if (score >= 70 && score <= 100) {
    return "A";
  } else if (score >= 60 && score <= 69) {
    return "B";
  } else if (score >= 50 && score <= 59) {
    return "C";
  } else if (score >= 40 && score <= 49) {
    return "D";
  } else {
    return "F";
  }
}

function summarizeStudent(students) {
  return students.map(function(student) {
    let name = student.name;
    let score = student.score;
    let grade = gradeScore(score);

    return name + " scored " + score + " — Grade: " + grade;
  });
}


const students = [
  { name: "Amara", score: 88 },
  { name: "John", score: 62 },
  { name: "Bola", score: 45 }
];

console.log(summarizeStudent(students));