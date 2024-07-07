"use client"

import Image from "next/image"
import { MonteCarlo } from "next/font/google"
import AudioPlayer from "./components/AudioPlayer"
import Countdown from "./components/Countdown"
import ConfirmationForm from "./components/ConfirmationForm"
import Carousel from "./components/carousel"

export const monteCarlo = MonteCarlo({ subsets: ["latin"], weight: ["400"] })

export default function Home() {
	return (
		<main className="flex relative lg:max-w-3xl mx-auto min-h-screen flex-col items-center border-x border-[#B4A180]">
			<AudioPlayer />
			<section className="h-screen w-full bg-[url('/hero-bg.jpg')] bg-cover">
				<div className="bg-black/50 h-full w-full flex items-center justify-center relative">
					<div className="flex items-center justify-center flex-col">
						<span className="text-xl mb-2">NOS CASAMOS</span>
						<h1 className={`${monteCarlo.className} text-5xl lg:text-6xl mb-4`}>
							Sarah y Dani
						</h1>
						<span className="text-xl">26 de Septiembre 2024</span>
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
				<h3 className="text-center text-xl max-w-[25ch]">
					A veces lo que empieza como una locura se convierte en lo mejor de tu
					vida
				</h3>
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
						className="w-full object-cover mb-4"
						alt="foto de iglesia"
					/>
					<div className="border-x-2 border-b-2 border-[#B4A180] bg-[#FAF4EB] flex flex-col items-center py-12 px-8">
						<h2 className={`${monteCarlo.className} text-4xl mb-8`}>
							Dónde y Cuándo
						</h2>
						<h3 className="text-2xl mb-4">Lugar de la boda</h3>
						<span className="text-lg mb-2">Garden House Eventos Boutique</span>
						<span className="text-lg mb-2">18:00 hrs</span>
						<span className="text-lg mb-8">
							Una cuadra pasando la Sede de Blooming, Octavo Anillo, Santa Cruz
							de la Sierra.
						</span>
						<a
							target="_blank"
							className="uppercase text-lg px-6 py-2 text-white bg-[#B4A180]"
							href="https://g.co/kgs/sSbPTsG"
						>
							Ver mapa
						</a>
					</div>
				</div>
			</section>
			<section className="px-8 py-20 bg-[#FFFDF7] text-[#191919] w-full grid place-items-center">
				<h2 className="text-2xl text-center mb-12">
					Te compartimos los detalles <br /> de la celebración
				</h2>
				<div className="relative flex items-start gap-6 pl-6 text-[#191919]">
					<div className="grid gap-6 text-xl relative">
						<div className="grid gap-4">
							<div className="flex items-center gap-2">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
									className="w-4 h-4"
								>
									<circle cx="12" cy="12" r="10"></circle>
									<polyline points="12 6 12 12 16 14"></polyline>
								</svg>
								18:00pm Recepción
							</div>
							<div className="flex items-center gap-2">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
									className="w-4 h-4"
								>
									<path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z"></path>
								</svg>
								18:30pm Ceremonia
							</div>
							<div className="flex items-center gap-2">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
									className="w-4 h-4"
								>
									<path d="M15.2 22H8.8a2 2 0 0 1-2-1.79L5 3h14l-1.81 17.21A2 2 0 0 1 15.2 22Z"></path>
									<path d="M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0"></path>
								</svg>
								20:00pm Brindis
							</div>
							<div className="flex items-center gap-2">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
									className="w-4 h-4"
								>
									<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path>
									<path d="M7 2v20"></path>
									<path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"></path>
								</svg>
								20:30pm Cena
							</div>
							<div className="flex items-center gap-2">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
									className="w-4 h-4"
								>
									<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"></path>
									<path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"></path>
									<path d="M2 21h20"></path>
									<path d="M7 8v3"></path>
									<path d="M12 8v3"></path>
									<path d="M17 8v3"></path>
									<path d="M7 4h0.01"></path>
									<path d="M12 4h0.01"></path>
									<path d="M17 4h0.01"></path>
								</svg>
								21:00pm Pastel
							</div>
							<div className="flex items-center gap-2">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
									className="w-4 h-4"
								>
									<circle cx="8" cy="18" r="4"></circle>
									<path d="M12 18V2l7 4"></path>
								</svg>
								21:30pm Baile
							</div>
							<div className="flex items-center gap-2">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
									className="w-4 h-4"
								>
									<circle cx="12" cy="12" r="10"></circle>
									<polyline points="12 6 12 12 16 14"></polyline>
								</svg>
								01:00am Fin de evento
							</div>
						</div>
					</div>
				</div>
			</section>
			<ConfirmationForm />
			<section className="text-[#191919] px-8 py-20 bg-[#FFFDF7] w-full">
				<div className="flex flex-col space-y-4 max-w-lg mb-8 text-center mx-auto">
					<h3 className="text-2xl leading-none tracking-tight">
						Regalos de boda
					</h3>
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
					<div className="space-y-4">
						<h3 className="text-xl font-medium mb-4">PayPal</h3>
						<a
							className="uppercase text-lg px-6 py-2 text-white bg-[#B4A180]"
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
