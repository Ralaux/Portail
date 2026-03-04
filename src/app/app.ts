import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  services = signal([
    {
      name: 'Excelsior',
      url: 'https://excelsior.r-alaux.fr',
      description: 'Accédez à vos outils excelsior',
      icon: '🚀'
    },
    {
      name: 'Table',
      url: 'https://table.r-alaux.fr',
      description: 'Gestion et visualisation de données',
      icon: '📊'
    }
  ]);
}
