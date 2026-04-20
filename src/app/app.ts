import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  env = environment;

  cards = [
    { label: 'Environment', value: this.env.envName },
    { label: 'Production Mode', value: String(this.env.production) },
    { label: 'API URL', value: this.env.apiUrl },
    { label: 'Debug Tools Enabled', value: String(this.env.enableDebugTools) },
    { label: 'Build Label', value: this.env.buildLabel }
  ];
}
