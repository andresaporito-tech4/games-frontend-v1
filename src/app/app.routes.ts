import { Routes } from '@angular/router';

// HOME
import { HomeComponent } from './modules/home/home.component';

// GAMES
import { GameListComponent } from './modules/games/pages/game-list/game-list.component';

// USERS
import { UserListComponent } from './modules/users/pages/user-list/user-list.component';
import { UserRegisterComponent } from './modules/users/pages/user-register/user-register.component';
import { UserDetailsComponent } from './modules/users/pages/user-details/user-details.component';

// PAYMENTS
import { PaymentListComponent } from './modules/payments/pages/payment-list/payment-list.component';
import { PaymentStatusComponent } from './modules/payments/pages/payment-status/payment-status.component';
import { PaymentDetailsComponent } from './modules/payments/pages/payment-details/payment-details.component';
import { GameDetailsComponent } from './modules/games/pages/game-details/game-details.component';
import { GameCreateComponent } from './modules/games/pages/game-create/game-create.component';
import { PaymentCreateComponent } from './modules/payments/pages/payment-create/payment-create.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },

  // GAMES
 { path: 'games', component: GameListComponent },
  { path: 'games/create', component: GameCreateComponent },
  { path: 'games/:id', component: GameDetailsComponent },

  // USERS
  { path: 'users', component: UserListComponent },
  { path: 'users/register', component: UserRegisterComponent },
  { path: 'users/:id', component: UserDetailsComponent },

  // PAYMENTS
  { path: 'payments', component: PaymentListComponent },
  { path: 'payments/status', component: PaymentStatusComponent },
  { path: 'payments/create', component: PaymentCreateComponent },
  { path: 'payments/:id', component: PaymentDetailsComponent },

];
