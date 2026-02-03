import { Injectable } from '@nestjs/common';

@Injectable()
export class CacheService {
  private cache = new Map<string, { data: any; expires: number }>();

  get<T>(key: string) {
    const entry = this.cache.get(key);
    if (!entry || Date.now() > entry.expires) return null;
    return entry.data as T;
  }

  set<T>(key: string, data: T, ttlMs: number) {
    this.cache.set(key, {
      data,
      expires: Date.now() + ttlMs,
    });
  }
}
