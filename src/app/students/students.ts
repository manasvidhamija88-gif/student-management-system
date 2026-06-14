import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-students',
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students {

  studentName = '';
  searchText = '';

  students = [
    {
      name: 'Rahul',
      addedDate: new Date()
    },
    {
      name: 'Priya',
      addedDate: new Date()
    },
    {
      name: 'Anjali',
      addedDate: new Date()
    }
  ];

  addStudent() {

    if (this.studentName.trim()) {

      this.students.push({
        name: this.studentName,
        addedDate: new Date()
      });

      this.studentName = '';
    }
  }

  removeStudent(index: number) {
    this.students.splice(index, 1);
  }

}