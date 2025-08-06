declare module '@binance/connector' {
  export class Spot {
    constructor(apiKey?: string, apiSecret?: string, options?: {
      baseURL?: string;
      [key: string]: any;
    });
    
    // Account Information
    accountInformation(): Promise<any>;
    dailyAccountSnapshot(type: AccountSnapshotType, options?: any): Promise<any>;
    userAsset(options?: { needBtcValuation?: boolean }): Promise<any>;
    
    // Add other methods as needed
    [key: string]: any;
  }
  
  export class WebsocketStream {
    constructor(options?: any);
    [key: string]: any;
  }
  
  export class WebsocketAPI {
    constructor(apiKey?: string, apiSecret?: string, options?: any);
    [key: string]: any;
  }
  
  export const PrivateKeyAlgo: any;
  export const TimeUnit: any;
  
  // Enums and Types
  export enum AccountSnapshotType {
    SPOT = 'SPOT',
    MARGIN = 'MARGIN',
    FUTURES = 'FUTURES'
  }
  
  export enum Side {
    BUY = 'BUY',
    SELL = 'SELL'
  }
  
  export enum OrderType {
    LIMIT = 'LIMIT',
    MARKET = 'MARKET',
    STOP_LOSS = 'STOP_LOSS',
    STOP_LOSS_LIMIT = 'STOP_LOSS_LIMIT',
    TAKE_PROFIT = 'TAKE_PROFIT',
    TAKE_PROFIT_LIMIT = 'TAKE_PROFIT_LIMIT',
    LIMIT_MAKER = 'LIMIT_MAKER'
  }
}
