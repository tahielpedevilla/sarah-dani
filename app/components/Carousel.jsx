import Image from "next/image"
import { Swiper, SwiperSlide, useSwiper } from "swiper/react"

import "swiper/css"

const images = [
	"/sd-12.webp",
	"/sd-11.webp",
	"/sd-10.webp",
	"/sd-9.webp",
	"/sd-8.webp",
	"/sd-7.webp",
	"/sd-6.webp",
	"/sd-5.webp",
	"/sd-4.webp",
	"/sd-3.webp",
	"/sd-2.webp",
	"/sd-1.webp",
]

export default function Carousel() {
	return (
		<Swiper spaceBetween={24} slidesPerView="auto" className="w-screen">
			{images.map((image, index) => (
				<SwiperSlide
					key={index}
					className="max-w-[80vw] lg:max-w-[27vw] p-[6px] bg-[#f6eed5] w-full first:ml-6 last:mr-6"
				>
					<Image
						loading="eager"
						alt={`sarah & dani ${index}`}
						width={3456}
						height={5184}
						className="shrink-0 aspect-[3/4] object-cover bg-[#f6eed5]"
						src={image}
					/>
				</SwiperSlide>
			))}
			<SwiperNavigationPrev />
			<SwiperNavigationNext />
		</Swiper>
	)
}

function SwiperNavigationPrev() {
	const swiper = useSwiper()
	return (
		<button
			className="w-12 h-12 lg:w-16 lg:h-16 flex items-center justify-center rounded-full bg-[#f6eed5] absolute z-[1] bottom-1/2 left-8 lg:left-40 translate-y-1/2 lg:hover:scale-105 transition-transform duration-500 ease-out"
			onClick={() => swiper.slidePrev()}
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
				strokeWidth={1.5}
				stroke="#4F5F41"
				className="w-6 h-6 lg:w-7 lg:h-7"
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M15.75 19.5L8.25 12l7.5-7.5"
				/>
			</svg>
		</button>
	)
}

function SwiperNavigationNext() {
	const swiper = useSwiper()
	return (
		<button
			className="w-12 h-12 lg:w-16 lg:h-16 flex items-center justify-center rounded-full bg-[#f6eed5] absolute z-[1] bottom-1/2 right-8 lg:right-40 translate-y-1/2 lg:hover:scale-105 transition-transform duration-500 ease-out"
			onClick={() => swiper.slideNext()}
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
				strokeWidth={1.5}
				stroke="#4F5F41"
				className="w-6 h-6 lg:w-7 lg:h-7"
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M8.25 4.5l7.5 7.5-7.5 7.5"
				/>
			</svg>
		</button>
	)
}
