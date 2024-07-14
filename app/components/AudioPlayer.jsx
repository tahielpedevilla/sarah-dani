"use client"

import { useRef, useState, useEffect } from "react"

const AudioPlayer = () => {
  const musicRef = useRef(null)
  const [showMusicDialog, setShowMusicDialog] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const storedChoice = localStorage.getItem("musicChoice")
    setShowMusicDialog(storedChoice === null)
    
    if (storedChoice === "true") {
      playAudio()
    }
  }, [])

  const playAudio = () => {
    musicRef.current.play().catch(error => {
      console.error("Audio playback failed:", error)
      setIsPlaying(false)
    })
    setIsPlaying(true)
  }

  const pauseAudio = () => {
    musicRef.current.pause()
    setIsPlaying(false)
  }

  const togglePlay = () => {
    if (musicRef.current) {
      isPlaying ? pauseAudio() : playAudio()
    }
  }

  const handleMusicChoice = (choice) => {
    setShowMusicDialog(false)
    localStorage.setItem("musicChoice", choice.toString())
    
    if (choice) {
      playAudio()
    }
  }

  return (
    <>
      {showMusicDialog && (
        <div
          className={`fixed inset-0 px-6 flex items-center justify-center z-[9999]`}
        >
          <div className="bg-[#9f917a] shadow-lg py-16 px-6 text-center">
            <p className="text-lg">
              ¿Querés ver la invitación mientras escuchas una canción?
            </p>
            <div className="mt-4 flex items-center justify-center gap-4">
              <button
                onClick={() => handleMusicChoice(true)}
                className="uppercase text-lg px-6 py-2 text-[#B4A180] bg-white"
              >
                Sí
              </button>
              <button
                onClick={() => handleMusicChoice(false)}
                className="uppercase text-lg px-6 py-2 text-white border border-white"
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