function BaseEntity(name) {
  this.name = name;
  this.items = [];
}

BaseEntity.prototype.addItem = function(item) {
  if (!this.items.includes(item)) {
    this.items.push(item);
  }
};

BaseEntity.prototype.getItems = function() {
  return this.items;
};

function Course(title) {
  BaseEntity.call(this, title);
  this.title = title;
  this.students = this.items;
}

Course.prototype = Object.create(BaseEntity.prototype);
Course.prototype.constructor = Course;

Course.prototype.addStudent = function(student) {
  const studentName = typeof student === "string" ? student : student.name;
  this.addItem(studentName);
  if (typeof student === "object" && student !== null && typeof student.addCourse === "function") {
    student.addCourse(this.title);
  }
};

function Teacher(name) {
  BaseEntity.call(this, name);
  this.courses = this.items;
}

Teacher.prototype = Object.create(BaseEntity.prototype);
Teacher.prototype.constructor = Teacher;

Teacher.prototype.addCourse = function(course) {
  const courseTitle = typeof course === "string" ? course : course.title;
  this.addItem(courseTitle);
};

function Student(name) {
  BaseEntity.call(this, name);
  this.courses = this.items;
}

Student.prototype = Object.create(BaseEntity.prototype);
Student.prototype.constructor = Student;

Student.prototype.addCourse = function(courseTitle) {
  this.addItem(courseTitle);
};

Student.prototype.viewCourses = function() {
  console.log(`${this.name}: ${this.courses.join(", ")}`);
  return this.courses;
};

const jsCourse = new Course("JavaScript Basics");
const netCourse = new Course("Мережеві технології");

const teacher = new Teacher("Ігор Тупичак");
teacher.addCourse(jsCourse);
teacher.addCourse(netCourse);

const student1 = new Student("Олег Коваль");
const student2 = new Student("Марія Ткач");

jsCourse.addStudent(student1);
jsCourse.addStudent(student2);
netCourse.addStudent(student1);

student1.viewCourses();
student2.viewCourses();
console.log(jsCourse.students);
console.log(teacher.courses);
