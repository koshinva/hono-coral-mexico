import nodemailer from 'nodemailer';

export function createMailer() {
  if (process.env.NODE_ENV === 'local-development') {
    return nodemailer.createTransport({
      host: 'localhost',
      port: 1025,
      secure: false,
    });
  }

  return nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT) || 465,
    secure: true,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });
}

export async function verifyMailer() {
  try {
    const mailer = createMailer();
    await mailer.verify();
    console.log('✅ Mailer connected to Mail.ru SMTP');
  } catch (err) {
    console.error('❌ Mailer connection failed:', err);
  }
}

export async function sendMail(options: { to: string; subject: string; text: string }) {
  try {
    const mailer = createMailer();

    await mailer.sendMail({
      from: `"MyApp" <${process.env.MAIL_USER}>`,
      to: options.to,
      subject: options.subject,
      html: options.text,
    });

    console.log('✅ Email sent successfully');
  } catch (error) {
    console.error('Error sending email:', error);
  }
}
