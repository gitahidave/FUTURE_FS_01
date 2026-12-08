import { MailtrapClient } from 'mailtrap';

const isSandbox = process.env.MAILTRAP_USE_SANDBOX === 'true';

const client = new MailtrapClient({
    token: process.env.MAILTRAP_TOKEN,
    ...(isSandbox && process.env.MAILTRAP_INBOX_ID
        ? { testInboxId: Number(process.env.MAILTRAP_INBOX_ID) }
        : {}),
});

const escapeHtml = (str = '') =>
    String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

export const sendContactNotification = async ({ name, email, message }) => {
    if (!process.env.MAILTRAP_TOKEN || !process.env.NOTIFY_EMAIL) {
        console.warn('Mailtrap credentials missing — skipping email notification.');
        return;
    }

    const sender = {
        email: isSandbox
            ? 'portfolio@sandbox.mailtrap.io'
            : process.env.MAILTRAP_SENDER_EMAIL || 'hello@yourdomain.com',
        name: 'Portfolio Contact',
    };

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');

    await client.send({
        from: sender,
        to: [{ email: process.env.NOTIFY_EMAIL }],
        reply_to: { email, name },
        subject: `New Portfolio Inquiry from ${name}`,
        text: `New Message from Your Portfolio\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `
      <h2>New Message from Your Portfolio</h2>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Message:</strong></p>
      <p>${safeMessage}</p>
    `,
        category: 'Portfolio Contact',
    });
};