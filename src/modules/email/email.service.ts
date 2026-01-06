import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import getHtml from './templates/confirmEmail';

@Injectable()
export class EmailService {
  constructor(private mailerService: MailerService) {}

  async sendActivationEmail(to: string, link: string) {
    await this.mailerService.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject: 'Activation Email on' + process.env.HOST_URL,
      html: getHtml(link),
    });
  }
}
