import { User } from "./models/User";
import { Logger } from "./services/Logger";
import { EmailNotification } from "./services/EmailNotification";
import { SMSNotification } from "./services/SMSNotification";
import { PushNotification } from "./services/PushNotification";
import { NotificationService } from "./services/NotificationService";
import { INotificationService } from "./core/interfaces";

const logger = new Logger();

const channels = [
  new EmailNotification(logger),
  new SMSNotification(logger),
  new PushNotification(logger),
];

const notificationService: INotificationService = new NotificationService(channels);

const user = new User(
  "example@email.com",
  "+380123456789",
  "device-token-abc"
);

notificationService.notify(user, "Ваш платіж оброблено успішно!");
