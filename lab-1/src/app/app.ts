import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {HeroComponent} from "./components/hero/hero";
import {AboutComponent} from "./components/about/about";
import {SkillsComponent} from "./components/skills/skills";
import {FooterComponent} from "./components/footer/footer";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeroComponent, AboutComponent, SkillsComponent, FooterComponent ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio-app');
}
