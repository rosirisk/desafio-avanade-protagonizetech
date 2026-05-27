import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TarefaComponent } from './Components/tarefa/tarefa';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TarefaComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App { 
  title = 'frontend';
}