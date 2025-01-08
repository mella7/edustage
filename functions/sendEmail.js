const nodemailer = require("nodemailer");

exports.handler = async (event) => {
  try {
    // Parse incoming data
    const { name, email, subject, message } = JSON.parse(event.body);

    // Configure nodemailer
    let transporter = nodemailer.createTransport({
      service: "Gmail", // Or replace with your SMTP service
      auth: {
        user: process.env.EMAIL_USER, // Set these in Netlify Environment Variables
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email options
    let mailOptions = {
      from: process.env.EMAIL_USER,
      to: user 
      subject: subject || "No Subject",
      html: `
        <h2>You have a message from ${name}</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong><br/> ${message}</p>
      `,
    };

    // Send mail
    await transporter.sendMail(mailOptions);

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, message: "Email sent successfully!" }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false, error: error.message }),
    };
  }
};

