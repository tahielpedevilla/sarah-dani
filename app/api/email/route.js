import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(request) {
	const { name, contact, adults, children } = await request.json()

	const transport = nodemailer.createTransport({
		service: "gmail",
		auth: {
			user: process.env.MY_EMAIL,
			pass: process.env.MY_PASSWORD,
		},
	})

	const confirmationMessage = `
    <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
          }
          h1 {
            color: #4a4a4a;
          }
          .details {
            background-color: #f9f9f9;
            padding: 15px;
            border-radius: 5px;
            margin-top: 20px;
          }
          .detail-item {
            margin-bottom: 10px;
          }
          .label {
            font-weight: bold;
          }
        </style>
      </head>
      <body>
        <h1>Confirmación de Asistencia</h1>
        <p>Se ha recibido una nueva confirmación de asistencia para la boda:</p>
        <div class="details">
          <div class="detail-item"><span class="label">Nombre:</span> ${name}</div>
          <div class="detail-item"><span class="label">Número de contacto:</span> ${contact}</div>
          <div class="detail-item"><span class="label">Adultos:</span> ${adults}</div>
          <div class="detail-item"><span class="label">Niños:</span> ${children}</div>
        </div>
      </body>
    </html>
  `

	const mailOptions = {
		from: process.env.MY_EMAIL,
		to: process.env.RECIPIENT_EMAIL,
		subject: `${name} confirmó su asistencia a tu boda`,
		html: confirmationMessage,
	}

	const sendMailPromise = () =>
		new Promise((resolve, reject) => {
			transport.sendMail(mailOptions, function (err) {
				if (!err) {
					resolve("Email sent")
				} else {
					reject(err.message)
				}
			})
		})

	try {
		await sendMailPromise()
		return NextResponse.json({
			message:
				"¡Gracias por confirmar tu asistencia a nuestra boda! Esperamos con ansias celebrar este día especial con vos.",
		})
	} catch (err) {
		console.error(err)
		return NextResponse.json({ error: err.message }, { status: 500 })
	}
}
