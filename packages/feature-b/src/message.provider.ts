import { Provider } from '@angular/core';
import { FEATURE_MESSAGE } from './lib/tokens/message.token';
import { FeatureMessageService } from './lib/services/message.service';

export function provideFeatureMessage(): Provider[] {
  return [
    { provide: FEATURE_MESSAGE, useClass: FeatureMessageService }
  ];
}