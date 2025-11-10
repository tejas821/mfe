import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { MessageModule } from 'primeng/message';
import { FEATURE_MESSAGE, FeatureMessagePort } from '../tokens/message.token';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'lib-feature-b',
  imports: [CommonModule, FormsModule, MessageModule],
  templateUrl: './feature-b.html',
  styleUrl: './feature-b.scss',
})
export class FeatureB {
  private port = inject<FeatureMessagePort>(FEATURE_MESSAGE);
  text = computed(() => this.port.message());
}
