class Person {
  #email;
  #id;

  constructor(name, email, id) {
    this.name = name;
    this.email = email;
    this.id = id;
  }

  set email(value) {
    if (value.includes("@")) {
      this.#email = value;
    }
  }

  get email() {
    return this.#email;
  }

  set id(value) {
    if (value > 0) {
      this.#id = value;
    }
  }

  get id() {
    return this.#id;
  }

  describeRole() {
    return `Person: ${this.name}`;
  }
}

class Principal extends Person {
  constructor(name, email, id) {
    super(name, email, id);
    this.members = [];
  }

  addMember(member) {
    this.members.push(member);
  }

  removeMember(memberId) {
    this.members = this.members.filter(member => member.id !== memberId);
  }

  listMembers() {
    return this.members;
  }

  describeRole() {
    return `Principal: ${this.name}, manages ${this.members.length} members.`;
  }
}

class Teacher extends Person {
  constructor(name, email, id, subject) {
    super(name, email, id);
    this.subject = subject;
    this.gradedStudents = [];
  }

  gradeStudent(student, grade) {
    this.gradedStudents.push({ studentName: student.name, grade: grade });
  }

  listGradedStudents() {
    return this.gradedStudents;
  }

  describeRole() {
    return `Teacher: ${this.name}, teaches ${this.subject}.`;
  }
}

class Student extends Person {
  constructor(name, email, id) {
    super(name, email, id);
    this.enrolledSubjects = [];
  }

  enroll(subject) {
    this.enrolledSubjects.push(subject);
  }

  viewSubjects() {
    return this.enrolledSubjects;
  }

  describeRole() {
    return `Student: ${this.name}, enrolled in ${this.enrolledSubjects.length} subjects.`;
  }
}

const principalObj = new Principal("Ahmed", "ahmed@school.com", 1);
const teacherObj = new Teacher("Sara", "sara@school.com", 2, "Math");
const studentObj = new Student("Ali", "ali@school.com", 3);

principalObj.addMember(teacherObj);
principalObj.addMember(studentObj);

teacherObj.gradeStudent(studentObj, 95);

studentObj.enroll("Math");
studentObj.enroll("Science");

const schoolMembers = [principalObj, teacherObj, studentObj];

for (let i = 0; i < schoolMembers.length; i++) {
  console.log(schoolMembers[i].describeRole());
}
