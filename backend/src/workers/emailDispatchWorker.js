const { Worker } = require("bullmq");
const { connection } = require("../config/redis");
const db = require("../config/db");
const nodemailer = require("nodemailer");

// ✅ Configure Gmail SMTP
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // your Gmail ID
    pass: process.env.EMAIL_PASS, // your App Password
  },
});

const emailDispatchWorker = new Worker(
  "emailDispatch",
  async (job) => {
    const { taskId, message } = job.data;

    try {
      // Send the email
      const info = await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.TEMP_EMAIL,
        subject: "Task Update Notification",
        text: message,
      });

      console.log(`✅ Email sent: ${info.messageId}`);

      // Log in DB
      await db("email_jobs").insert({
        task_id: taskId,
        status: "sent",
        message: message,
        created_at: new Date(),
      });
    } catch (err) {
      console.error("❌ Email sending failed:", err.message);

      // Log failure
      await db("email_jobs").insert({
        task_id: taskId,
        status: "failed",
        message: err.message,
        created_at: new Date(),
      });
    }
  },
  { connection }
);

module.exports = emailDispatchWorker;
