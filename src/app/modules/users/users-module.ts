import { NgModule } from '@angular/core';
import { UserRegisterComponent } from './pages/user-register/user-register.component';
import { UserDetailsComponent } from './pages/user-details/user-details.component';

@NgModule({
  imports: [
    UserRegisterComponent,
    UserDetailsComponent
  ]
})
export class UsersModule {}
