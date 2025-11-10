// packages/feature-b/src/lib/message.token.ts
import { InjectionToken } from '@angular/core';

export interface FeatureMessagePort {
  message: import('@angular/core').Signal<string | null>;
  setMessage: (value: string | null) => void;
}

export const FEATURE_MESSAGE = new InjectionToken<FeatureMessagePort>('FEATURE_MESSAGE');
