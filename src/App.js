import React from "react";
import "./App.css";

// Base Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, my name is ${this.name}.`;
  }

  getRole() {
    return "Person";
  }
}

// Student Class (Inheritance + Overriding)
class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }

  greet() {
    return `Hello, my name is ${this.name} and I'm studying ${this.major}.`;
  }

  getRole() {
    return "Student";
  }
}

// Teacher Class (Inheritance + Overriding)
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  greet() {
    return `Hello, my name is ${this.name} and I teach ${this.subject}.`;
  }

  getRole() {
    return "Teacher";
  }
}

function App() {
  const people = [
    new Person("Alex Johnson", 30),
    new Student("Emma Watson", 20, "Computer Science"),
    new Teacher("Dr. James Wilson", 45, "Mathematics"),
  ];

  return (
    <div className="container">
      <h1>Person Class Hierarchy</h1>

      {people.map((person, index) => (
        <div className="card" key={index}>
          <h2>
            {person.name} ({person.getRole()})
          </h2>
          <p>Age: {person.age}</p>
          <p><i>{person.greet()}</i></p>

          {person instanceof Student && (
            <p>Major: {person.major}</p>
          )}

          {person instanceof Teacher && (
            <p>Teaching: {person.subject}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;