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
		<main className="flex relative lg:max-w-3xl mx-auto min-h-screen flex-col items-center border-x border-x-[#B4A180]">
			<AudioPlayer />
			<section className="h-[100svh] bg-center w-full bg-[url('/hero-bg.jpg')] bg-cover">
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
					El amor es una decisión y nosotros decidimos decirnos sí cada día de
					nuestra vida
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
				<div className="border-2 border-[#B4A180] flex flex-col items-center py-12 px-4 w-full text-center">
					<p className={`${monteCarlo.className} text-3xl mb-8`}>
						Con la bendición de Dios y en compañía de nuestros padres
					</p>
					<span className={`${monteCarlo.className} text-3xl mb-2`}>
						Padres de la novia
					</span>
					<span className="text-lg mb-2">Sr. Marcos Julio Molina</span>
					<span className="text-lg mb-8">Sra. Cynthia Valeria Alcaraz</span>

					<span className={`${monteCarlo.className} text-3xl mb-2`}>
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
						src="/foto-del-lugar.webp"
						width="2048"
						height="1364"
						className="w-full object-cover"
						alt="garden house eventos boutique"
					/>
					<div className="border-x-2 border-b-2 border-[#B4A180] bg-[#FAF4EB] flex flex-col items-center py-12 px-8">
						<h2 className={`${monteCarlo.className} text-4xl mb-8`}>
							Dónde y Cuándo
						</h2>
						<span className="text-lg font-semibold mb-2">
							Garden House Eventos Boutique
						</span>
						<span className="text-lg mb-2">Recepción: 18:00 hs</span>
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
				<h2 className={`${monteCarlo.className} text-4xl text-center mb-6`}>
					Te compartimos los detalles de la celebración
				</h2>
				<hr className="bg-[#191919] h-[1px] w-1/3 mx-auto" />
				<div className="max-w-md mx-auto mt-8">
					<div className="grid gap-6 text-xl text-center">
						<div className="pb-4">
							<p className="font-semibold">18:00 hs</p>
							<p className={`${monteCarlo.className} text-3xl`}>Recepción</p>
						</div>
						<div className="pb-4">
							<p className="font-semibold">18:30 hs</p>
							<p className={`${monteCarlo.className} text-3xl`}>Ceremonia</p>
						</div>
						<div className="pb-4">
							<p className="font-semibold">20:00 hs</p>
							<p className={`${monteCarlo.className} text-3xl`}>Brindis</p>
						</div>
						<div className="pb-4">
							<p className="font-semibold">20:30 hs</p>
							<p className={`${monteCarlo.className} text-3xl`}>Cena</p>
						</div>
						<div className="pb-4">
							<p className="font-semibold">21:00 hs</p>
							<p className={`${monteCarlo.className} text-3xl`}>Pastel</p>
						</div>
						<div className="pb-4">
							<p className="font-semibold">21:30 hs</p>
							<p className={`${monteCarlo.className} text-3xl`}>Baile</p>
						</div>
						<div>
							<p className="font-semibold">01:00 hs</p>
							<p className={`${monteCarlo.className} text-3xl`}>
								Fin de evento
							</p>
						</div>
					</div>
				</div>
				<svg
					viewBox="0 0 873 81"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
					className="h-6 mx-auto mt-16"
				>
					<circle cx="693.5" cy="39.5" r="9" stroke="#000" stroke-width="3" />
					<circle cx="736" cy="39.5" r="9" stroke="#000" stroke-width="3" />
					<mask id="a" fill="#fff">
						<path
							fill-rule="evenodd"
							clip-rule="evenodd"
							d="M797.809 0C787.36 21.035 778.267 29.593 757.5 40.31c20.767 10.716 29.86 19.274 40.309 40.308 27.113-20.049 43.678-28.376 74.224-40.309C841.487 28.376 824.922 20.05 797.809 0"
						/>
					</mask>
					<path
						d="m757.5 40.31-1.376-2.667-5.166 2.666 5.166 2.666zM797.809 0l1.784-2.412-2.878-2.128-1.593 3.205zm0 80.618-2.687 1.335 1.593 3.206 2.878-2.128zm74.224-40.309 1.091 2.795 7.153-2.795-7.153-2.794zm-113.157 2.666c10.501-5.419 18.271-10.402 24.758-16.818 6.496-6.426 11.556-14.14 16.862-24.822l-5.374-2.67c-5.143 10.354-9.853 17.435-15.708 23.226-5.864 5.8-13.024 10.455-23.29 15.752zm-2.752 0c10.266 5.298 17.426 9.952 23.29 15.752 5.855 5.792 10.565 12.873 15.708 23.226l5.374-2.67c-5.306-10.68-10.366-18.395-16.862-24.821-6.487-6.417-14.257-11.4-24.758-16.819zm43.469 40.056c26.861-19.863 43.182-28.071 73.531-39.927l-2.183-5.59c-30.742 12.01-47.55 20.457-74.916 40.692zm-3.568-80.619c27.366 20.236 44.174 28.682 74.916 40.692l2.183-5.59c-30.349-11.855-46.67-20.063-73.531-39.926z"
						fill="#000"
						mask="url(#a)"
					/>
					<path
						d="m705.252 40.134 9.424-16.22 10.059 16.22-10.059 16.22z"
						stroke="#000"
						stroke-width="3"
					/>
					<circle cx="135.5" cy="39.5" r="9" stroke="#000" stroke-width="3" />
					<circle cx="178" cy="39.5" r="9" stroke="#000" stroke-width="3" />
					<path
						d="m147.252 40.134 9.424-16.22 10.059 16.22-10.059 16.22zM746 40h16"
						stroke="#000"
						stroke-width="3"
					/>
					<mask id="b" fill="#fff">
						<path
							fill-rule="evenodd"
							clip-rule="evenodd"
							d="M74.223 0c10.45 21.035 19.543 29.593 40.309 40.31-20.766 10.716-29.86 19.274-40.309 40.308C47.11 60.57 30.545 52.242 0 40.31 30.545 28.376 47.11 20.05 74.223 0"
						/>
					</mask>
					<path
						d="m114.532 40.31 1.376-2.667 5.166 2.666-5.166 2.666zM74.223 0 72.44-2.412l2.878-2.128 1.592 3.205zm0 80.618 2.687 1.335-1.592 3.206-2.878-2.128zM0 40.31l-1.092 2.795-7.153-2.795 7.153-2.794zm113.157 2.666c-10.502-5.419-18.271-10.402-24.758-16.818-6.496-6.426-11.556-14.14-16.862-24.822l5.373-2.67C82.053 9.02 86.764 16.1 92.618 21.891c5.864 5.8 13.025 10.455 23.29 15.752zm2.751 0c-10.265 5.298-17.426 9.952-23.29 15.752C86.764 64.52 82.053 71.6 76.91 81.953l-5.373-2.67c5.305-10.68 10.366-18.395 16.862-24.821 6.487-6.417 14.256-11.4 24.758-16.819zM72.44 83.031C45.579 63.168 29.258 54.96-1.092 43.104l2.184-5.59c30.741 12.01 47.55 20.457 74.915 40.692zm3.567-80.619C48.642 22.648 31.833 31.094 1.092 43.104l-2.184-5.59C29.258 25.66 45.578 17.452 72.44-2.411z"
						fill="#000"
						mask="url(#b)"
					/>
					<path d="M751 40H110" stroke="#000" stroke-width="3" />
				</svg>
			</section>
			<ConfirmationForm />
			<section className="text-[#191919] px-8 pb-20 bg-[#FFFDF7] w-full">
				<svg
					viewBox="0 0 853 108"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
					className="h-8 mx-auto relative -top-8"
				>
					<path
						d="M398.139 107.189c-16.591-45.22-148.351-53.954-254.085-15.033-15.833 4.393-27.868 7.899-42.115 7.397-7.51-.264-14.39-2.041-20.361-5.85C63.438 82.137 67.47 47.024 95.352 49.7m0 0q1.197.115 2.453.324m-2.453-.324c.826.037 1.646.148 2.453.324m-2.453-.324q-.255-.012-.51-.013m2.963.337q.292.05.588.103m-.588-.103c10.026 2.191 17.973 14.504 9.089 21.028-6.277 4.61-15.933.955-15.351-8.56m362.847 44.697c16.591-45.22 148.351-53.954 254.085-15.033 15.833 4.393 27.868 7.899 42.115 7.397 7.511-.264 14.39-2.041 20.361-5.85 18.14-11.567 14.108-46.68-13.774-44.004m0 0q-1.197.115-2.453.324m2.453-.324c-.826.037-1.646.148-2.453.324m2.453-.324q.255-.012.511-.013m-2.964.337q-.293.05-.588.103m.588-.103c-10.026 2.191-17.973 14.504-9.089 21.028 6.277 4.61 15.933.955 15.351-8.56"
						stroke="#000"
						stroke-width="3"
					/>
					<path
						clip-rule="evenodd"
						d="M434.91 56.938c2.259-5.662 3.68-13.873 3.68-23.01 0-6.771-4.966-24.743-11.092-30.929-6.125 6.186-11.091 24.158-11.091 30.93 0 9.48 1.529 17.963 3.938 23.637-23.549-16.821-42.521-.27-54.366 4.306 16.147-.617 37.091 8.925 49.419 21.058 5.072 4.992 9.048 10.655 11.927 16.7 2.932-7.01 7.292-13.578 13.078-19.273 11.838-11.651 31.98-21.208 47.496-21.101-12.595-5.438-30.711-18.428-52.989-2.318Z"
						stroke="#000"
						stroke-width="3"
					/>
					<path
						d="M794.819 92.159c5.846 1.728 14.153 2.388 23.251 1.548 6.743-.622 26.415-8.302 32.011-14.97-16.212-4.55-35.282-6.296-42.053-6.38-11.013-.136-4.611 6.768-13.209 19.802Zm-736.457 0c-5.846 1.728-14.153 2.388-23.25 1.548-6.744-.622-26.416-8.302-32.012-14.97 16.212-4.55 35.282-6.296 42.054-6.38 11.012-.136 4.61 6.768 13.208 19.802Z"
						stroke="#000"
						stroke-width="3"
					/>
				</svg>
				<div className="flex flex-col space-y-4 max-w-lg mb-8 text-center mx-auto mt-12">
					<h2 className={`${monteCarlo.className} text-4xl text-center`}>
						Regalos de boda
					</h2>
					<p className="text-lg">
						Agradecemos que quieras bendecirnos en el comienzo de nuestra nueva
						vida juntos. Como vivimos en España, no podemos recibir regalos
						físicos, pero aquí te dejamos algunas opciones.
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
					className={`${monteCarlo.className} text-center text-4xl max-w-[15ch] mb-6`}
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
			<section className="w-full relative py-10 overflow-x-hidden">
				<Carousel />
			</section>
			<footer className="w-full py-4 px-6 border-t border-t-[#B4A180]">
				<p className="text-sm text-[#191919] text-center">
					Desarrollado por{" "}
					<a
						href="https://www.tahielpedevilla.com"
						className="font-medium text-[#B4A180] hover:text-[#8C7A5B] transition-colors duration-300"
						target="_blank"
						rel="noopener noreferrer"
					>
						Tahiel Pedevilla
					</a>
				</p>
			</footer>
		</main>
	)
}
