"use client"

import { useState, useEffect, useCallback } from "react"
import { monteCarlo } from "../page"

const calculateTimeLeft = (targetDate) => {
	const difference = new Date(targetDate).getTime() - Date.now()

	if (difference > 0) {
		return {
			days: Math.floor(difference / (1000 * 60 * 60 * 24)),
			hours: Math.floor(
				(difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
			),
			minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
			seconds: Math.floor((difference % (1000 * 60)) / 1000),
			isFinished: false,
		}
	}

	return { days: 0, hours: 0, minutes: 0, seconds: 0, isFinished: true }
}

const formatTime = (value) => value.toString().padStart(2, "0")

export default function Countdown({ targetDate }) {
	const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetDate))
	const [, forceUpdate] = useState()

	const updateTimeLeft = useCallback(() => {
		setTimeLeft(calculateTimeLeft(targetDate))
		forceUpdate({})
	}, [targetDate])

	useEffect(() => {
		const timer = setInterval(updateTimeLeft, 1000)
		return () => clearInterval(timer)
	}, [updateTimeLeft])

	return (
		<section className="bg-[url('/countdown-bg.jpg')] bg-center bg-cover w-full">
			<div className="py-32 bg-black/50 h-full w-full flex flex-col items-center justify-center text-center">
				<h2 className={`${monteCarlo.className} text-4xl lg:text-6xl`}>
					{timeLeft.isFinished ? "¡Ha llegado el momento!" : "Faltan"}
				</h2>
				<ul className="flex justify-center items-center mt-8 space-x-4 lg:space-x-6">
					{[
						{ value: timeLeft.days, label: "días" },
						{ value: timeLeft.hours, label: "horas" },
						{ value: timeLeft.minutes, label: "minutos" },
						{ value: timeLeft.seconds, label: "segundos" },
					].map((item, index) => (
						<li key={item.label} className="flex items-center">
							{index > 0 && index <= 3 && (
								<span className="text-2xl leading-none block lg:text-4xl proportional-nums -mt-4 lg:-mt-8 mr-4">
									:
								</span>
							)}
							<div className="flex flex-col items-center">
								<span
									suppressHydrationWarning
									className="text-3xl leading-none block lg:text-4xl proportional-nums"
								>
									{formatTime(item.value)}
								</span>
								<span className={`text-lg text-center mx-auto`}>
									{item.label}
								</span>
							</div>
						</li>
					))}
				</ul>
				<span className={`${monteCarlo.className} text-4xl lg:text-6xl mt-6`}>
					{timeLeft.isFinished ? "¡Celebremos!" : "para nuestra boda"}
				</span>
			</div>
		</section>
	)
}
