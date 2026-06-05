import { ILogger, INotificationChannel, IUserData } from "../core/interfaces";

export class PushNotification implements INotificationChannel {
  constructor(private logger: ILogger) {}

  send(user: IUserData, message: string): void {
    this.logger.log(`Sending PUSH to ${user.deviceToken}`);
    console.log(`Push sent to ${user.deviceToken}: ${message}`);
  }
}
