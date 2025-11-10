import { signal, Injectable } from '@angular/core';
import type { FeatureMessagePort } from '../tokens/message.token';

@Injectable({ providedIn: null }) // provided by host to ensure one instance
export class FeatureMessageService implements FeatureMessagePort {
  message = signal<string | null>(null);
  setMessage = (value: string | null) => this.message.set(value);
}