const nodemailer = require("nodemailer");

function hasSmtpEnv() {
  return (
    process.env.SMTP_HOST &&
    process.env.SMTP_PORT &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.EMAIL_FROM
  );
}

function buildTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

async function sendBookingConfirmation({ toEmail, eventName, eventDate, seatNumber, price }) {
  // If SMTP isn't configured, simulate SMS via console log.
  if (!hasSmtpEnv()) {
    // eslint-disable-next-line no-console
    console.log(
      `[SMS SIMULATION] Booking confirmed for ${toEmail}: ${eventName} (${eventDate}), seat ${seatNumber}, ₹${price}`
    );
    return { simulated: true };
  }

  const transporter = buildTransport();
  const subject = `Booking confirmed: ${eventName}`;
  const text = `Your booking is confirmed.\n\nEvent: ${eventName}\nDate: ${eventDate}\nSeat: ${seatNumber}\nPrice: ₹${price}\n`;

  const info = await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: toEmail,
    subject,
    text,
  });

  return { messageId: info.messageId };
}

module.exports = { sendBookingConfirmation };

