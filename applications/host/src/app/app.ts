import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeatureA } from '@mfe/feature-a';
import { FeatureB } from '@mfe/feature-b';

@Component({
  imports: [CommonModule,FeatureA, FeatureB],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'host';
}
