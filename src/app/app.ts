import { Component } from '@angular/core';
import { StoreContainer } from './store/store-container/store-container';

@Component({
  selector: 'app-root',
  imports: [StoreContainer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

}