import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QUESTIONS, Question } from './quiz';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  questions = QUESTIONS;
  currentIndex = signal(0);
  selectedOption = signal('');
  score = signal(0);
  finished = signal(false);

  nextQuestion() {
    if (this.selectedOption() === this.questions[this.currentIndex()].answer) {
      this.score.set(this.score() + 1);
    }
    this.selectedOption.set('');
    if (this.currentIndex() < this.questions.length - 1) {
      this.currentIndex.set(this.currentIndex() + 1);
    } else {
      this.finished.set(true);
    }
  }
}
