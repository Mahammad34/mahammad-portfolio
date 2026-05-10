import { useEffect, useState } from "react"
import castleImage from "./assets/castle.webp"
import heroImage from "./assets/mahammad.jpeg"

import { AnimatePresence, motion } from "framer-motion"

function App() {

  const [page, setPage] = useState(1)
  const [typedText, setTypedText] = useState("")
  const [doorOpen, setDoorOpen] = useState(false)

  const storyText = "Now let's dive into my story..."

  useEffect(() => {

    if (page === 2) {

      let index = 0

      const interval = setInterval(() => {

        setTypedText(storyText.slice(0, index))

        index++

        if (index > storyText.length) {
          clearInterval(interval)
        }

      }, 70)

      return () => clearInterval(interval)

    }

  }, [page])

  return (
    <div className="bg-black text-white overflow-hidden min-h-screen">

      <AnimatePresence mode="wait">

        {/* HERO PAGE */}
        {page === 1 && (

          <motion.section
            key="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative h-screen flex items-center justify-center overflow-hidden"
          >

            {/* BACKGROUND */}
            <img
              src={castleImage}
              alt="castle"
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />

            <div className="absolute inset-0 bg-black/80"></div>

            <div className="absolute w-[600px] h-[600px] bg-red-900/20 blur-[180px] rounded-full"></div>

            {/* HERO CONTENT */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2 }}
              className="relative z-10 text-center px-6"
            >

              {/* IMAGE */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                }}
                className="w-[180px] h-[180px] md:w-[260px] md:h-[260px] rounded-full overflow-hidden border border-red-900 shadow-2xl mx-auto mb-10"
              >
                <img
                  src={heroImage}
                  alt="Mahammad"
                  className="w-full h-full object-cover object-top scale-110"
                />
              </motion.div>

              {/* NAME */}
              <h1 className="text-4xl md:text-7xl tracking-[10px] font-semibold uppercase">
                Mahammad
              </h1>

              {/* SUBTITLE */}
              <p className="mt-6 text-gray-400 tracking-[5px] uppercase text-xs md:text-sm">
                The Rise Of A Digital Warrior
              </p>

            </motion.div>

            {/* NEXT BUTTON */}
            <button
              onClick={() => setPage(2)}
              className="absolute right-10 md:right-20 text-sm md:text-lg tracking-[4px] uppercase border border-zinc-700 px-6 py-4 hover:bg-white hover:text-black transition-all duration-500"
            >
              Enter Story →
            </button>

          </motion.section>
        )}

        {/* STORY PAGE */}
        {page === 2 && (

          <motion.section
            key="story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen bg-[#0b0a09] flex items-center justify-center px-6 py-20"
          >

            {/* BACK BUTTON */}
            <button
              onClick={() => setPage(1)}
              className="absolute top-10 left-10 tracking-[4px] uppercase border border-zinc-700 px-5 py-3 hover:bg-white hover:text-black transition-all duration-500"
            >
              ← Back
            </button>

            {/* BOOK */}
            <div className="relative w-full max-w-6xl h-[700px] perspective-[2000px]">

              {/* LEFT PAGE */}
              <motion.div
                initial={{ rotateY: -90 }}
                animate={{ rotateY: 0 }}
                transition={{
                  duration: 1.8,
                  ease: "easeInOut",
                }}
                className="absolute left-0 top-0 w-1/2 h-full bg-[#d8c7a3] origin-right shadow-2xl rounded-l-xl border-r border-[#b29b72]"
              />

              {/* RIGHT PAGE */}
              <motion.div
                initial={{ rotateY: 90 }}
                animate={{ rotateY: 0 }}
                transition={{
                  duration: 1.8,
                  ease: "easeInOut",
                }}
                className="absolute right-0 top-0 w-1/2 h-full bg-[#e7d7b4] origin-left shadow-2xl rounded-r-xl"
              />

              {/* CONTENT */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  delay: 1.8,
                  duration: 2,
                }}
                className="absolute inset-0 z-20 flex flex-col justify-center px-10 md:px-24 text-black"
              >

                {/* TITLE */}
                <h2 className="text-3xl md:text-5xl text-center mb-16 tracking-[5px] uppercase">

                  {typedText}

                </h2>

                {/* STORY */}
                <div className="space-y-8 text-lg md:text-2xl leading-[2] max-w-4xl mx-auto">

                  <p>
                    My name is Mahammad.
                  </p>

                  <p>
                    I completed my B.Tech from a tier-3 college,
                    where opportunities were limited but ambition was not.
                  </p>

                  <p>
                    Through failures, pressure, uncertainty and silence,
                    I continued learning and exploring technology with relentless curiosity.
                  </p>

                  <p>
                    I am not chasing ordinary success.
                    I seek knowledge, growth and the ability to create something meaningful in the digital world.
                  </p>

                </div>

                {/* NEXT BUTTON */}
                <div className="flex justify-end mt-16">

                  <button
                    onClick={() => setPage(3)}
                    className="tracking-[4px] uppercase border border-black px-6 py-4 hover:bg-black hover:text-white transition-all duration-500"
                  >
                    Enter Projects →
                  </button>

                </div>

              </motion.div>

            </div>

          </motion.section>
        )}

        {/* PROJECT PAGE */}
        {page === 3 && (

          <motion.section
            key="projects"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen bg-black flex items-center justify-center px-6"
          >

            {/* BACK BUTTON */}
            <button
              onClick={() => setPage(2)}
              className="absolute top-10 left-10 tracking-[4px] uppercase border border-zinc-700 px-5 py-3 hover:bg-white hover:text-black transition-all duration-500 z-50"
            >
              ← Story
            </button>

            <div className="w-full max-w-7xl">

              {/* TITLE */}
              <div className="text-center mb-20">

                <h2 className="text-4xl md:text-6xl tracking-[8px] uppercase">
                  Project Chamber
                </h2>

              </div>

              {/* CLOSED DOOR */}
              {!doorOpen && (

                <div className="flex flex-col items-center justify-center">

                  {/* DOOR */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative w-[280px] md:w-[400px] h-[500px] bg-gradient-to-b from-[#2a1810] to-[#120909] border-[10px] border-[#3d2418] rounded-t-[200px] shadow-2xl"
                  >

                    {/* INNER LINE */}
                    <div className="absolute inset-6 border border-[#5a3927] rounded-t-[160px]"></div>

                    {/* HANDLE */}
                    <div className="absolute right-8 top-1/2 w-5 h-5 bg-yellow-700 rounded-full"></div>

                  </motion.div>

                  {/* OPEN BUTTON */}
                  <button
                    onClick={() => setDoorOpen(true)}
                    className="mt-14 tracking-[5px] uppercase border border-zinc-700 px-8 py-5 hover:bg-white hover:text-black transition-all duration-500"
                  >
                    Open Projects →
                  </button>

                </div>
              )}

              {/* WALL + FRAMES */}
              {doorOpen && (

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 2 }}
                  className="relative bg-[#151515] border border-zinc-800 rounded-[40px] p-10 md:p-20 shadow-2xl"
                >

                  {/* TITLE */}
                  <div className="text-center mb-16">

                    <h2 className="text-3xl md:text-5xl tracking-[6px] uppercase text-gray-200">
                      
                    </h2>

                  </div>

                  {/* FRAMES */}
                  <div className="grid md:grid-cols-3 gap-10">

                    {/* FRAME 1 */}
                    <motion.div
                      whileHover={{ y: -10 }}
                      className="bg-black border-[8px] border-[#3b2a1f] rounded-xl p-6 shadow-2xl"
                    >

                      <div className="h-[250px] bg-gradient-to-b from-red-900/30 to-black rounded-lg mb-6"></div>

                      <h3 className="text-2xl mb-4">
                        Online Shopping Website
                      </h3>

                      <p className="text-gray-400 leading-[1.8]">
                        A modern commerce experience crafted with elegant interaction and smooth design.
                      </p>

                    </motion.div>

                    {/* FRAME 2 */}
                    <motion.div
                      whileHover={{ y: -10 }}
                      className="bg-black border-[8px] border-[#3b2a1f] rounded-xl p-6 shadow-2xl"
                    >

                      <div className="h-[250px] bg-gradient-to-b from-blue-900/30 to-black rounded-lg mb-6"></div>

                      <h3 className="text-2xl mb-4">
                        SaaS Apps
                      </h3>

                      <p className="text-gray-400 leading-[1.8]">
                        Smart systems designed to simplify workflows and create scalable digital experiences.
                      </p>

                    </motion.div>

                    {/* FRAME 3 */}
                    <motion.div
                      whileHover={{ y: -10 }}
                      className="bg-black border-[8px] border-[#3b2a1f] rounded-xl p-6 shadow-2xl"
                    >

                      <div className="h-[250px] bg-gradient-to-b from-zinc-700/30 to-black rounded-lg mb-6"></div>

                      <h3 className="text-2xl mb-4">
                        Dropshipping Website
                      </h3>

                      <p className="text-gray-400 leading-[1.8]">
                        A scalable business platform focused on branding, automation and global reach.
                      </p>

                    </motion.div>

                  </div>

                  {/* NEXT BUTTON */}
                  <div className="flex justify-end mt-20">

                    <button
                      onClick={() => setPage(4)}
                      className="tracking-[4px] uppercase border border-zinc-700 px-6 py-4 hover:bg-white hover:text-black transition-all duration-500"
                    >
                      The End →
                    </button>

                  </div>

                </motion.div>
              )}

            </div>

          </motion.section>
        )}

        {/* END PAGE */}
        {page === 4 && (

          <motion.section
            key="end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative h-screen bg-black flex flex-col items-center justify-center text-center px-6"
          >

            {/* BACK BUTTON */}
            <button
              onClick={() => setPage(3)}
              className="absolute top-10 left-10 tracking-[4px] uppercase border border-zinc-700 px-5 py-3 hover:bg-white hover:text-black transition-all duration-500"
            >
              ← Projects
            </button>

            <h1 className="text-5xl md:text-8xl tracking-[10px] uppercase mb-10">
              The End
            </h1>

            <p className="text-gray-500 tracking-[5px] uppercase text-sm">
              — Chapter One Complete —
            </p>

          </motion.section>
        )}

      </AnimatePresence>

    </div>
  )
}

export default App