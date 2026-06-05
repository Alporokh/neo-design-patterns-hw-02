import { ILogger, INotificationChannel, IUserData } from "../core/interfaces";

export class EmailNotification implements INotificationChannel {
  constructor(private logger: ILogger) {}

  send(user: IUserData, message: string): void {
    this.logger.log(`Sending EMAIL to ${user.email}`);
    console.log(`Email sent to ${user.email}: ${message}`);
  }
}
