import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent implements OnInit {
  title:  string = "Task Manager";
  taskName: string ="";
  addTask() {
    console.log(this.taskName);
  }
  constructor() { }

  ngOnInit() {
  }

}
