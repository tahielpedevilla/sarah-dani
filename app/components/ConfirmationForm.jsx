import { useState } from "react"
import { useForm } from "react-hook-form"
import { monteCarlo } from "../page"
import { sendEmail } from "../services/email"

export default function ConfirmationForm() {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm()
	const [formSubmitted, setFormSubmitted] = useState(false)
	const [submitStatus, setSubmitStatus] = useState(null)

	async function onSubmit(data) {
		if (!formSubmitted) {
			try {
				setSubmitStatus("sending")
				await sendEmail(data)
				setFormSubmitted(true)
				setSubmitStatus("success")
				reset()
			} catch (error) {
				console.error("Error al enviar el email:", error)
				setSubmitStatus("error")
			}
		}
	}

	return (
		<section className="px-8 py-20 bg-[#FFFDF7] text-[#191919] w-full grid place-items-center">
			<div className="max-w-md mx-auto">
				<div className="flex flex-col items-center space-y-4 mb-8 text-center">
					<h2 className={`${monteCarlo.className} text-4xl text-center mb-12`}>
						Confirma tu asistencia a la boda
					</h2>
					<p className="text-lg">
						Por favor, completa los siguientes campos para confirmar tu
						presencia.
					</p>
				</div>
				<div className="mb-8">
					<form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
						<div className="space-y-2">
							<label className="font-medium leading-none" htmlFor="name">
								Nombre
							</label>
							<input
								className="flex h-12 w-full border border-[#B4A180] bg-background px-4 py-2 text-lg placeholder:text-[#191919] focus-visible:outline-none focus-visible:border-[#B4A180] focus-visible:ring-2 focus-visible:ring-[#B4A180]"
								name="name"
								{...register("name", { required: "El nombre es requerido" })}
								placeholder="Ingresa tu nombre"
							/>
							{errors.name && (
								<p className="text-red-500">{errors.name.message}</p>
							)}
						</div>
						<div className="space-y-2">
							<label className="font-medium leading-none" htmlFor="contact">
								Número de WhatsApp
							</label>
							<input
								className="flex h-12 w-full border border-[#B4A180] bg-background px-4 py-2 text-lg placeholder:text-[#191919] focus-visible:outline-none focus-visible:border-[#B4A180] focus-visible:ring-2 focus-visible:ring-[#B4A180]"
								name="contact"
								placeholder="Ingresa un número de contacto"
								type="tel"
								{...register("contact", {
									required: "El número de contacto es requerido",
									pattern: {
										value: /^[0-9]+$/,
										message: "Por favor, ingresa solo números",
									},
								})}
							/>
							{errors.contact && (
								<p className="text-red-500">{errors.contact.message}</p>
							)}
						</div>
						<div className="space-y-2">
							<label className="font-medium leading-none" htmlFor="adults">
								Número de adultos
							</label>
							<select
								className="flex h-12 w-full border border-[#B4A180] bg-background px-4 py-2 text-lg focus-visible:outline-none focus-visible:border-[#B4A180] focus-visible:ring-2 focus-visible:ring-[#B4A180]"
								name="adults"
								{...register("adults", {
									required: "Selecciona el número de adultos",
								})}
							>
								{[...Array(10)].map((_, i) => (
									<option key={i} value={i + 1}>
										{i + 1}
									</option>
								))}
							</select>
							{errors.adults && (
								<p className="text-red-500">{errors.adults.message}</p>
							)}
						</div>
						<div className="space-y-2">
							<label className="font-medium leading-none" htmlFor="children">
								Número de niños
							</label>
							<select
								className="flex h-12 w-full border border-[#B4A180] bg-background px-4 py-2 text-lg focus-visible:outline-none focus-visible:border-[#B4A180] focus-visible:ring-2 focus-visible:ring-[#B4A180]"
								name="children"
								{...register("children", {
									required: "Selecciona el número de niños",
								})}
							>
								{[...Array(11)].map((_, i) => (
									<option key={i} value={i}>
										{i}
									</option>
								))}
							</select>
							{errors.children && (
								<p className="text-red-500">{errors.children.message}</p>
							)}
						</div>
						<button
							className="uppercase block mx-auto text-lg px-8 py-3 text-white bg-[#B4A180] hover:bg-[#a38f6f] transition-colors duration-300 disabled:bg-gray-400"
							type="submit"
							disabled={formSubmitted || submitStatus === "sending"}
						>
							{submitStatus === "sending"
								? "Enviando..."
								: "Confirmar asistencia"}
						</button>
					</form>
					{submitStatus === "success" && (
						<p className="text-[#a38f6f] mt-4 text-center">
							¡Gracias por confirmar tu asistencia!
						</p>
					)}
					{submitStatus === "error" && (
						<p className="text-red-500 mt-4 text-center">
							Hubo un error al enviar tu confirmación. Por favor, intenta de
							nuevo más tarde.
						</p>
					)}
				</div>
			</div>
		</section>
	)
}
