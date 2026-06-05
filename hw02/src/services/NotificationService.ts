import { INotificationChannel, INotificationService, IUserData } from "../core/interfaces";

export class NotificationService implements INotificationService {
  constructor(private channels: INotificationChannel[]) {}

  notify(user: IUserData, message: string): void {
    this.channels.forEach((channel) => channel.send(user, message));
  }
}
