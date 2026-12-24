import Mailgen from 'mailgen';
import nodemailer from 'nodemailer';

// ==============================
// Email Configuration
// ==============================
const EMAIL_CONFIG = {
	host: process.env.MAILTRAP_SMTP_HOST,
	port: Number(process.env.MAILTRAP_SMTP_PORT) || 2525,
	secure: false,
	auth: {
		user: process.env.MAILTRAP_SMTP_USER,
		pass: process.env.MAILTRAP_SMTP_PASS,
	},

	fromAddress: process.env.EMAIL_FROM || 'mail@example.com',
};

// ==============================
// Send Email Utility
// ==============================
const sendEmail = async ({ email, subject, mailgenContent }) => {
	try {
		// ==============================
		// Mailgen Setup
		// ==============================
		const mailGenerator = new Mailgen({
			theme: 'default',

			product: {
				name: 'Task Manager',

				link: process.env.CLIENT_URL || 'https://taskmanagerlink.com',
			},
		});

		// Generate HTML + Plain Text
		const emailHtml = mailGenerator.generate(mailgenContent);

		const emailText = mailGenerator.generatePlaintext(mailgenContent);

		// ==============================
		// Nodemailer Transport
		// ==============================
		const transporter = nodemailer.createTransport({
			host: EMAIL_CONFIG.host,

			port: EMAIL_CONFIG.port,

			auth: {
				user: EMAIL_CONFIG.auth.user,
				pass: EMAIL_CONFIG.auth.pass,
			},
		});

		// ==============================
		// Mail Options
		// ==============================
		const mailOptions = {
			from: `"Task Manager" <${EMAIL_CONFIG.fromAddress}>`,
			to: email,
			subject: subject,
			text: emailText,
			html: emailHtml,
		};
		console.log('Sending email...');

		// ==============================
		// Send Mail
		// ==============================
		await transporter.sendMail(mailOptions);
		console.log(`Email sent successfully to ${email}`);
		return true;
	} catch (error) {
		console.error('Mail Sending Error:', error.message);
		throw error;
	}
};

// ==============================
// Verification Email Template
// ==============================
const emailVerificationMailgenContent = (username, verificationUrl) => {
	return {
		body: {
			name: username,
			intro: "Welcome to Task Manager! We're excited to have you on board.",
			action: {
				instructions: 'To verify your email, click the button below:',
				button: {
					color: '#4684b1',
					text: 'Verify Email',
					link: verificationUrl,
				},
			},
			outro: 'If you did not create this account, you can ignore this email.',
		},
	};
};
// ==============================
// Forgot Password Template
// ==============================
const forgotPasswordEMailgenContent = (username, resetUrl) => {
	return {
		body: {
			name: username,
			intro: 'We received a password reset request for your account.',
			action: {
				instructions: 'Click the button below to reset your password:',
				button: {
					color: '#67009e',
					text: 'Reset Password',
					link: resetUrl,
				},
			},
			outro: 'If you did not request this, you can safely ignore this email.',
		},
	};
};
export { sendEmail, emailVerificationMailgenContent, forgotPasswordEMailgenContent };





