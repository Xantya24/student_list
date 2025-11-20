const students = [];

function addStudents() {
  const name = prompt("Enter the student's name: ");
  const grade = parseInt(prompt("Enter the student's grade: "));
  let className = prompt("Enter the student's class: ");

  const student = {
    name: name,
    grade: grade,
    className: className,
  };

  students.push(student); // const students = [{ name : Haris, grade : 100}] <- to push the object into a variable, in other words.
  alert('Student added!');
}

function viewStudents() {
  let studentList = 'List of students: \n';
  for (const student of students) {
    studentList += `${student.name} from class ${student.className}: ${student.grade}\n`;
  }
  alert(studentList);
}
