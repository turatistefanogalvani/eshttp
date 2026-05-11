import { Component, signal } from '@angular/core';
import { FooComponent } from './foo-component/foo-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FooComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('eshhtp');
}
