import { Component, OnInit, signal } from '@angular/core';
import { Site } from './components/site/site';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Site],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('project');
}
