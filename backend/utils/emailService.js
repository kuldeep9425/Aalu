import nodemailer from 'nodemailer';

const sendEmail = async (options) => {
  // Use Ethereal for testing
  const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
      user: 'trey.hegmann58@ethereal.email', // Replace with generated ethereal user if needed, or we just log it. Let's create a dynamic test account.
    }
  });

  // Better: Create test account dynamically if not set
  let testAccount = await nodemailer.createTestAccount();
  
  const tempTransporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false, 
    auth: {
      user: testAccount.user, 
      pass: testAccount.pass, 
    },
  });

  const mailOptions = {
    from: '"Aalu Project" <noreply@aalu.com>',
    to: options.email,
    subject: options.subject,
    text: options.message,
  };

  const info = await tempTransporter.sendMail(mailOptions);
  console.log("Message sent: %s", info.messageId);
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
};

export default sendEmail;
