import { ILogger, INotificationChannel, IUserData } from "../core/interfaces";

export class SMSNotification implements INotificationChannel {
  constructor(private logger: ILogger) {}

  send(user: IUserData, message: string): void {
    this.logger.log(`Sending SMS to ${user.phone}`);
    console.log(`SMS sent to ${user.phone}: ${message}`);
  }
}
