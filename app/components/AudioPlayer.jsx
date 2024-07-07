"use client"

import { useRef, useState } from "react"

const AudioPlayer = () => {
	const musicRef = useRef(null)

	const storedChoice =
		typeof window !== "undefined" &&
		window.localStorage &&
		localStorage.getItem("musicChoice")

	const initialShowMusicDialog = storedChoice === null

	const [showMusicDialog, setShowMusicDialog] = useState(initialShowMusicDialog)
	const [isPlaying, setIsPlaying] = useState(false)

	const togglePlay = () => {
		if (musicRef.current) {
			if (isPlaying) {
				musicRef.current.pause()
				setIsPlaying(false)
			} else {
				musicRef.current.play()
				setIsPlaying(true)
			}
		}
	}

	const handleMusicChoice = (choice) => {
		setShowMusicDialog(false)
		if (choice) {
			musicRef.current.play()
			setIsPlaying(true)
		}

		if (typeof window !== "undefined" && window.localStorage) {
			localStorage.setItem("musicChoice", JSON.stringify(choice))
		}
	}

	return (
		<>
			{showMusicDialog && (
				<div
					className={`fixed inset-0 px-6 flex items-center justify-center z-[9999]`}
				>
					<div className="bg-[#B4A180] shadow-lg py-8 px-6 text-center">
						<p>¿Querés ver la invitación mientras escuchas una canción?</p>
						<div className="mt-4 flex justify-center gap-4">
							<button
								onClick={() => handleMusicChoice(true)}
								className="border py-2 px-6 text-center text-[#B4A180] hover:bg-[#d0bfa0] border-[#958364] flex items-center justify-center leading-snug bg-[#B4A180] hover:border-[#B4A180] transition-colors duration-300"
							>
								Sí
							</button>
							<button
								onClick={() => handleMusicChoice(false)}
								className="uppercase text-lg px-6 py-2 text-white bg-[#B4A180] mt-12"
							>
								No, gracias.
							</button>
						</div>
					</div>
				</div>
			)}
			<div className="absolute top-4 right-4 z-50">
				<audio
					ref={musicRef}
					src="/Ojitos-Lindos_Piano-Instrumental.mp3"
					loop
				/>
				<button
					onClick={togglePlay}
					aria-label={isPlaying ? "Pausar" : "Reproducir"}
					className="flex items-center gap-[2px]"
				>
					<span className="text-sm">{isPlaying ? "Pausar" : "Reproducir"}</span>
					{isPlaying ? (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="currentColor"
							className="w-6"
						>
							<path
								fillRule="evenodd"
								d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12ZM9 8.25a.75.75 0 0 0-.75.75v6c0 .414.336.75.75.75h.75a.75.75 0 0 0 .75-.75V9a.75.75 0 0 0-.75-.75H9Zm5.25 0a.75.75 0 0 0-.75.75v6c0 .414.336.75.75.75H15a.75.75 0 0 0 .75-.75V9a.75.75 0 0 0-.75-.75h-.75Z"
								clipRule="evenodd"
							/>
						</svg>
					) : (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="currentColor"
							className="w-6"
						>
							<path
								fillRule="evenodd"
								d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm14.024-.983a1.125 1.125 0 0 1 0 1.966l-5.603 3.113A1.125 1.125 0 0 1 9 15.113V8.887c0-.857.921-1.4 1.671-.983l5.603 3.113Z"
								clipRule="evenodd"
							/>
						</svg>
					)}
				</button>
			</div>
		</>
	)
}

export default AudioPlayer
