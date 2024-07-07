"use client"

import Image from "next/image"
import { MonteCarlo } from "next/font/google"
import AudioPlayer from "./components/AudioPlayer"
import Countdown from "./components/Countdown"
import ConfirmationForm from "./components/ConfirmationForm"
import Carousel from "./components/Carousel"

export const monteCarlo = MonteCarlo({ subsets: ["latin"], weight: ["400"] })

export default function Home() {
	return (
		<main className="flex relative lg:max-w-3xl mx-auto min-h-screen flex-col items-center border-x border-[#B4A180]">
			<AudioPlayer />
			<section className="h-screen w-full bg-[url('/hero-bg.jpg')] bg-cover">
				<div className="bg-black/50 h-full w-full flex items-center justify-center relative">
					<div className="flex items-center justify-center flex-col">
						<span className="text-xl mb-4">NOS CASAMOS</span>
						<h1 className={`${monteCarlo.className} text-6xl lg:text-6xl mb-4`}>
							Sarah y Dani
						</h1>
						<span className="text-xl mt-6">26 de Septiembre 2024</span>
						<a href="#" className="absolute z-30 flex gap-2 bottom-8 text-lg">
							Desliza hacia abajo
							<svg
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 24 24"
								fill="currentColor"
								className="w-6"
							>
								<path
									fillRule="evenodd"
									d="M11.47 13.28a.75.75 0 0 0 1.06 0l7.5-7.5a.75.75 0 0 0-1.06-1.06L12 11.69 5.03 4.72a.75.75 0 0 0-1.06 1.06l7.5 7.5Z"
									clipRule="evenodd"
								/>
								<path
									fillRule="evenodd"
									d="M11.47 19.28a.75.75 0 0 0 1.06 0l7.5-7.5a.75.75 0 1 0-1.06-1.06L12 17.69l-6.97-6.97a.75.75 0 0 0-1.06 1.06l7.5 7.5Z"
									clipRule="evenodd"
								/>
							</svg>
						</a>
					</div>
				</div>
			</section>
			<section className="py-20 px-8 bg-[#B4A180] w-full grid place-items-center">
				<p className="text-center text-xl max-w-[25ch]">
					A veces lo que empieza como una locura se convierte en lo mejor de tu
					vida
				</p>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="currentColor"
					className="w-6 mt-6"
				>
					<path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
				</svg>
			</section>
			<section className="px-8 py-20 bg-[#FFFDF7] text-[#191919] w-full grid place-items-center">
				<div className="border-2 border-[#B4A180] flex flex-col items-center py-12 px-8 w-full text-center">
					<p className={`${monteCarlo.className} text-3xl mb-8`}>
						Con la bendición de Dios y en compañía de nuestros padres
					</p>
					<span className={`${monteCarlo.className} text-3xl mb-4`}>
						Padres de la novia
					</span>
					<span className="text-lg mb-2">Sr. Marcos Julio Molina</span>
					<span className="text-lg mb-8">Sra. Cynthia Valeria Alcaraz</span>

					<span className={`${monteCarlo.className} text-3xl mb-4`}>
						Padres del novio
					</span>
					<span className="text-lg mb-2">Sr. Darwin José Silva</span>
					<span className="text-lg mb-8">Sra. Yenny Desireet Groba</span>

					<p className={`${monteCarlo.className} text-3xl`}>
						Nos complace invitarte a ser parte de este gran día.
					</p>
				</div>
			</section>
			<Countdown targetDate="2024-09-26T18:00:00" />
			<section className="px-8 py-20 bg-[#FFFDF7] text-[#191919] w-full grid place-items-center">
				<div className="w-full text-center">
					<Image
						src="/foto-de-iglesia.png"
						width="640"
						height="480"
						className="w-full object-cover"
						alt="foto de iglesia"
					/>
					<div className="border-x-2 border-b-2 border-[#B4A180] bg-[#FAF4EB] flex flex-col items-center py-12 px-8">
						<h2 className={`${monteCarlo.className} text-4xl mb-8`}>
							Dónde y Cuándo
						</h2>
						<span className="text-lg font-semibold mb-2">
							Garden House Eventos Boutique
						</span>
						<span className="text-lg mb-2">Horario recepción: 18:00 hs</span>
						<a
							target="_blank"
							className="uppercase text-lg px-8 py-3 text-white bg-[#B4A180] hover:bg-[#a38f6f] transition-colors duration-300 mt-8"
							href="https://g.co/kgs/sSbPTsG"
						>
							Ver mapa
						</a>
					</div>
				</div>
			</section>
			<section className="px-8 py-20 bg-[#FFFDF7] text-[#191919] w-full">
				<h2 className={`${monteCarlo.className} text-4xl text-center mb-12`}>
					Te compartimos los detalles de la celebración
				</h2>
				<div className="max-w-md mx-auto">
					<div className="grid gap-6 text-xl text-center">
						<div className="pb-4">
							<p className="font-semibold">18:00</p>
							<p className={`${monteCarlo.className} text-3xl`}>Recepción</p>
						</div>
						<div className="pb-4">
							<p className="font-semibold">18:30</p>
							<p className={`${monteCarlo.className} text-3xl`}>Ceremonia</p>
						</div>
						<div className="pb-4">
							<p className="font-semibold">20:00</p>
							<p className={`${monteCarlo.className} text-3xl`}>Brindis</p>
						</div>
						<div className="pb-4">
							<p className="font-semibold">20:30</p>
							<p className={`${monteCarlo.className} text-3xl`}>Cena</p>
						</div>
						<div className="pb-4">
							<p className="font-semibold">21:00</p>
							<p className={`${monteCarlo.className} text-3xl`}>Pastel</p>
						</div>
						<div className="pb-4">
							<p className="font-semibold">21:30</p>
							<p className={`${monteCarlo.className} text-3xl`}>Baile</p>
						</div>
						<div>
							<p className="font-semibold">01:00</p>
							<p className={`${monteCarlo.className} text-3xl`}>
								Fin de evento
							</p>
						</div>
					</div>
				</div>
			</section>
			<ConfirmationForm />
			<section className="text-[#191919] px-8 py-20 bg-[#FFFDF7] w-full">
				<div className="flex flex-col space-y-4 max-w-lg mb-8 text-center mx-auto">
					<h2 className={`${monteCarlo.className} text-4xl text-center`}>
						Regalos de boda
					</h2>
					<p className="text-lg">
						Agradecemos que quieras bendecirnos en el comienzo de nuestra nueva
						vida juntos. Como vivimos en España, no podemos recibir regalos
						físicos, pero aquí te dejamos algunas opciones:
					</p>
				</div>
				<div className="grid gap-8 text-center mx-auto">
					<div className="space-y-4">
						<h3 className="text-xl font-medium">
							Cuentas bancarias en Bolivia
						</h3>
						<div className="grid gap-4">
							<div>
								<p className="text-lg font-medium">
									Banco Bisa Caja de ahorros
								</p>
								<p className="text-lg">7217214011 (bolivianos)</p>
							</div>
							<div>
								<p className="text-lg font-medium">
									Banco Bisa Caja de ahorros
								</p>
								<p className="text-lg">7217215018 (dólares)</p>
							</div>
						</div>
					</div>
					<div className="space-y-8">
						<h3 className="text-xl font-medium mb-4">PayPal</h3>
						<a
							target="_blank"
							className="uppercase text-lg px-8 py-3 text-white bg-[#B4A180] hover:bg-[#a38f6f] transition-colors duration-300"
							href="https://www.paypal.com/donate?hosted_button_id=PH7N6J48TQ6SW"
						>
							@SarahvMolina
						</a>
					</div>
					<div className="space-y-4">
						<h3 className="text-xl font-medium">Efectivo</h3>
						<p className="text-lg">
							El día de la boda habrá una cesta para dinero en efectivo.
						</p>
					</div>
				</div>
			</section>
			<section className="py-20 px-8 bg-[#B4A180] w-full grid place-items-center">
				<h3
					className={`${monteCarlo.className} text-center text-3xl max-w-[15ch] mb-6`}
				>
					Gracias por acompañarnos en este día tan especial para nosotros
				</h3>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="currentColor"
					className="w-8"
				>
					<path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
				</svg>
			</section>
			<section className="w-full relative py-20 overflow-x-hidden">
				<Carousel />
			</section>
		</main>
	)
}
