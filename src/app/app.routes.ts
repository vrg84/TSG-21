import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./inschrijfformulier/inschrijfformulier').then(
        ({ Inschrijfformulier }) => Inschrijfformulier,
      ),
  },
];
