import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';

import { FEATURE_MESSAGE, FeatureMessagePort } from '@mfe/feature-b';

@Component({
  selector: 'lib-feature-a',
  imports: [CommonModule,ButtonModule],
  templateUrl: './feature-a.html',
  styleUrl: './feature-a.scss',
})
export class FeatureA {
  private msg = inject<FeatureMessagePort>(FEATURE_MESSAGE);
  set() {
    this.msg.setMessage('Hello from feature‑a!');
  }
}
