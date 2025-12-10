const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/send", async (req, res) => {
  const { name, phone, email, message } = req.body; // ✅ FIXED

  console.log("Received Data:", req.body); // ✅ DEBUG (IMPORTANT)

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL,        // ✅ always use your own email
      to: process.env.EMAIL,          // ✅ where you receive messages
      replyTo: email,                 // ✅ user can be replied to
      subject: `New Contact Message from ${name}`,
      text: `
Name: ${name}
Email: ${email}
Phone: ${phone}

Message:
${message}
      `,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).send("Email sent successfully");
  } catch (error) {
    console.error("Email Error:", error);
    res.status(500).send("Email failed to send");
  }
});

app.listen(5000, () => {
  console.log("✅ Server running on port 5000");
});
