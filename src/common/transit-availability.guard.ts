import { CanActivate, Injectable } from '@nestjs/common';

@Injectable()
export class TransitAvailabilityGuard implements CanActivate {
  canActivate(): boolean {
    const hour = new Date().getHours();

    // Example: Unreliable API from 02:00 to 04:00
    if (hour >= 2 && hour <= 4) {
      throw new Error('Transit data unavailable at this time window');
    }

    return true;
  }
}
