import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class HeroComponent {
  name: string = 'Mohamed Khaled';
  jobTitle: string = 'Full Stack Developer';

  onViewProjects() {
    console.log('Navigating to projects...');
  }
}
