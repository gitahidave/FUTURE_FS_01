import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendContactNotification = async ({ name, email, message }) => {
  if (!process.env.SMTP_USER || !process.env.NOTIFY_EMAIL) return;

  await transporter.sendMail({
    from: '"Portfolio Contact" <portfolio@sandbox.mailtrap.io>',
    to: process.env.NOTIFY_EMAIL,
    replyTo: email,
    subject: `New Portfolio Inquiry from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `
      <h2>New Message from Your Portfolio</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, '<br>')}</p>
    `,
  });
};