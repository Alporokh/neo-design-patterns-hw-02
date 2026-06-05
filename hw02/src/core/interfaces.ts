export interface IUserData {
  email: string;
  phone: string;
  deviceToken: string;
}

export interface ILogger {
  log(message: string): void;
}

export interface INotificationChannel {
  send(user: IUserData, message: string): void;
}

export interface INotificationService {
  notify(user: IUserData, message: string): void;
}
