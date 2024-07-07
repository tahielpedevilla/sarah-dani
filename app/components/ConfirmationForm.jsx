export default function ConfirmationForm() {
	return (
		<section className="px-8 py-20 bg-[#FFFDF7] text-[#191919] w-full grid place-items-center">
			<div className="max-w-md mx-auto">
				<div className="flex flex-col items-center space-y-4 mb-8 text-center">
					<h3 className="text-3xl leading-tight">
						Confirma tu asistencia a la boda
					</h3>
					<p className="text-lg">
						Por favor, completa los siguientes campos para confirmar tu
						presencia.
					</p>
				</div>
				<div className="mb-8">
					<form className="space-y-6">
						<div className="space-y-2">
							<label
								className="text-lg font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
								htmlFor="name"
							>
								Nombre
							</label>
							<input
								className="flex h-12 w-full border border-[#B4A180] bg-background px-4 py-2 text-lg placeholder:text-[#191919] focus-visible:outline-none focus-visible:border-[#B4A180] focus-visible:ring-2 focus-visible:ring-[#B4A180]"
								id="name"
								placeholder="Ingresa tu nombre"
							/>
						</div>
						<div className="space-y-2">
							<label
								className="text-lg font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
								htmlFor="contact"
							>
								Número de WhatsApp o Contacto
							</label>
							<input
								className="flex h-12 w-full border border-[#B4A180] bg-background px-4 py-2 text-lg placeholder:text-[#191919] focus-visible:outline-none focus-visible:border-[#B4A180] focus-visible:ring-2 focus-visible:ring-[#B4A180]"
								id="contact"
								placeholder="Ingresa tu número de contacto"
								type="tel"
							/>
						</div>
						<div className="space-y-2">
							<label
								className="text-lg font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
								htmlFor="adults"
							>
								Número de adultos
							</label>
							<select
								className="flex h-12 w-full border border-[#B4A180] bg-background px-4 py-2 text-lg focus-visible:outline-none focus-visible:border-[#B4A180] focus-visible:ring-2 focus-visible:ring-[#B4A180]"
								id="adults"
							>
								{[...Array(10)].map((_, i) => (
									<option key={i} value={i + 1}>
										{i + 1}
									</option>
								))}
							</select>
						</div>
						<div className="space-y-2">
							<label
								className="text-lg font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
								htmlFor="children"
							>
								Número de niños
							</label>
							<select
								className="flex h-12 w-full border border-[#B4A180] bg-background px-4 py-2 text-lg focus-visible:outline-none focus-visible:border-[#B4A180] focus-visible:ring-2 focus-visible:ring-[#B4A180]"
								id="children"
							>
								{[...Array(11)].map((_, i) => (
									<option key={i} value={i}>
										{i}
									</option>
								))}
							</select>
						</div>
					</form>
				</div>
				<div className="flex justify-center">
					<button
						className="uppercase text-lg px-8 py-3 text-white bg-[#B4A180] hover:bg-[#a38f6f] transition-colors duration-300"
						type="submit"
					>
						Confirmar asistencia
					</button>
				</div>
			</div>
		</section>
	)
}
