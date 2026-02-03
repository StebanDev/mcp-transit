export interface ArrivalInfo {
  route: string;
  nextBusMinutes: number;
  followingBusMinutes?: number;
  reliability: 'high' | 'medium' | 'low';
  dataSource: 'live' | 'cache';
}
