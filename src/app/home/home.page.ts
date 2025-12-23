import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

import { AvatarComponent } from '../components/avatar/avatar.component';
import { BotonComponent } from '../components/boton/boton.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    AvatarComponent,
    BotonComponent
  ]
})
export class HomePage {}
