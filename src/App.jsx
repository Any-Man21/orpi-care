import React, { useState } from "react";
import {
  Moon,
  Sparkles,
  Heart,
  Quote,
  Star,
  Wind,
  Flame,
  Book,
  Feather,
  Compass,
  Map,
  Cloud,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const turtleMessages = [
  "Even if the stars burn out, Anim's love for Orpi will light the dark.",
  "Time is slow, but Anim's patience for Orpi's healing is infinite.",
  "To Anim, Orpi is not just a person; she is his entire sanctuary.",
  "The roots of the earth are deep, but Anim's devotion to Orpi runs deeper still.",
  "Anim whispered to the wind today that Orpi's smile is worth waiting lifetimes for.",
  "If this world were a mythic tale, Anim would spend every chapter simply keeping Orpi safe.",
  "The ancient dragons themselves would bow to the quiet, resilient strength Orpi holds.",
  "Anim asked me to tell you: you are the magic in his everyday world.",
  "Even when the skies are gray, Anim only sees the colors you bring to his life.",
  "Anim's heart beats in the exact same rhythm as Orpi's quietest sighs.",
  "There are a million realms across the cosmos, yet Anim chose this one just to be near Orpi.",
  "When Orpi rests, Anim stands guard over her dreams so no shadows may enter.",
  "The ocean is vast, but it cannot measure the depths of peace Anim wishes for you today.",
  "Every second you spend healing is a second Anim spends loving you more fiercely.",
  "Anim does not need you to be strong today. He just needs you to be here.",
];

const rabbitJokes = [
  "Are you a magician? Because whenever Anim looks at you, everyone else disappears! 🎩✨",
  "Anim says he loves you more than pizza... and we bunnies know that's a LOT. 🍕🐰",
  "Are you made of copper and tellurium? Because Anim thinks you're Cu-Te! 🧪💖",
  "We asked Anim what his favorite view is, and he just showed us a picture of you! 📸🥺",
  "Do you have a map? Because Anim keeps telling us he gets lost in your eyes! 🗺️👀",
  "If Anim had a star for every time he thought of you, he'd be holding a galaxy! 🌌✨",
  "We tried to measure how much Anim loves you, but our bunny calculators broke! 🧮💥",
  "Anim told us to bring you carrots to feel better, but we ate them. So we brought you his heart instead! 🥕❤️",
];

const sanctuaryPillars = [
  {
    icon: Flame,
    title: "The Dragon's Ember",
    desc: "A fire that never burns, only warms. On the days you feel coldest, whether from illness or exhaustion, know there is an eternal hearth kept lit purely to bring comfort to your spirit.",
    color: "text-orange-400/70",
  },
  {
    icon: Book,
    title: "The Unwritten Chronicle",
    desc: "Your pain today is just one small paragraph in the grand story we are writing together. I am not skipping pages; I am sitting with you and reading every word until the chapter turns.",
    color: "text-emerald-400/70",
  },
  {
    icon: Feather,
    title: "The Weightless Glade",
    desc: "Leave the heavy armor of expectations at the edge of the forest. In this space, you do not have to carry the weight of the world, or even your own thoughts. Let the ground hold you.",
    color: "text-blue-400/70",
  },
  {
    icon: Compass,
    title: "The True North",
    desc: "No matter how dark the woods get, or how lost you feel in your own mind, my voice and my presence will always be the compass guiding you safely back to warmth.",
    color: "text-purple-400/70",
  },
];

export default function OrpiCareApp() {
  const [turtleMsg, setTurtleMsg] = useState(turtleMessages[0]);
  const [rabbitJoke, setRabbitJoke] = useState(rabbitJokes[0]);
  const [showRabbitJoke, setShowRabbitJoke] = useState(false);
  const [isBreathing, setIsBreathing] = useState(false);

  const askTurtle = () => {
    let nextMsg;
    do {
      nextMsg =
        turtleMessages[Math.floor(Math.random() * turtleMessages.length)];
    } while (nextMsg === turtleMsg);
    setTurtleMsg(nextMsg);
  };

  const pokeRabbits = () => {
    let nextJoke;
    do {
      nextJoke = rabbitJokes[Math.floor(Math.random() * rabbitJokes.length)];
    } while (nextJoke === rabbitJoke);
    setRabbitJoke(nextJoke);
    setShowRabbitJoke(true);
    setTimeout(() => setShowRabbitJoke(false), 6000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans overflow-x-hidden selection:bg-amber-900 selection:text-amber-50">
      {/* Immersive Mythical Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-amber-200 rounded-full blur-[1px]"
            initial={{
              x:
                Math.random() *
                (typeof window !== "undefined" ? window.innerWidth : 1000),
              y:
                Math.random() *
                (typeof window !== "undefined" ? window.innerHeight : 1000),
              opacity: Math.random() * 0.5 + 0.1,
            }}
            animate={{
              y: [null, Math.random() * -100 - 50],
              x: [null, Math.random() * 100 - 50],
              opacity: [null, 0.8, 0],
            }}
            transition={{
              duration: Math.random() * 12 + 8,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-emerald-900/10 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-900/10 blur-[150px] rounded-full mix-blend-screen" />
      </div>

      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24 relative z-10 space-y-40">
        {/* HERO SECTION */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="text-center space-y-8 pt-10"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Moon
              className="w-16 h-16 text-amber-100/70 mx-auto drop-shadow-[0_0_20px_rgba(251,191,36,0.3)]"
              strokeWidth={1}
            />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-serif text-amber-50 tracking-wide leading-tight drop-shadow-lg">
            The Quiet Realm.
          </h1>
          <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-light">
            Beyond the pain, beyond the noise of the world, there is a forest
            waiting for you. Anim built this space so you can rest. You are
            safe, you are loved, and you are held.
          </p>
        </motion.section>

        {/* ORACLE TURTLE */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative bg-slate-900/60 border border-slate-700/50 rounded-3xl p-10 md:p-16 shadow-2xl backdrop-blur-md overflow-hidden text-center max-w-3xl mx-auto"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

          <div
            className="text-7xl mb-6 cursor-pointer hover:scale-110 transition-transform duration-700"
            onClick={askTurtle}
          >
            🐢
          </div>
          <h2 className="text-3xl font-serif text-emerald-200 mb-3">
            The Ancient Oracle Turtle
          </h2>
          <p className="text-base text-slate-400 mb-10 font-light italic">
            Tap the turtle to hear a secret he has been guarding across the
            ages.
          </p>

          <div className="relative p-10 bg-slate-950/60 rounded-3xl border border-emerald-900/30 shadow-inner">
            <Quote className="absolute top-6 left-6 w-8 h-8 text-emerald-700/30" />
            <motion.p
              key={turtleMsg}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="text-xl md:text-2xl text-emerald-100/90 font-serif leading-relaxed px-8"
            >
              "{turtleMsg}"
            </motion.p>
            <Quote className="absolute bottom-6 right-6 w-8 h-8 text-emerald-700/30 rotate-180" />
          </div>
        </motion.section>

        {/* NEW: PILLARS OF THE SANCTUARY */}
        <section className="space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-serif text-slate-100">
              The Four Pillars
            </h2>
            <p className="text-slate-400 mt-4 font-light text-lg">
              Concepts forged in love, built to protect your peace.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sanctuaryPillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                className="group relative bg-slate-900/40 border border-slate-800 hover:border-slate-600 rounded-3xl p-10 transition-colors duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-700">
                  <pillar.icon className={`w-32 h-32 ${pillar.color}`} />
                </div>
                <pillar.icon className={`w-10 h-10 mb-6 ${pillar.color}`} />
                <h3 className="text-2xl font-serif text-slate-200 mb-4">
                  {pillar.title}
                </h3>
                <p className="text-lg text-slate-400 leading-relaxed font-light relative z-10">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* THE BABY RABBITS */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center space-y-8"
        >
          <div className="text-center space-y-3">
            <h2 className="text-4xl font-serif text-pink-200/90">
              The Whispering Meadow
            </h2>
            <p className="text-slate-400 font-light text-lg">
              The meadow bunnies are waiting for you. Tap them.
            </p>
          </div>

          <div className="relative w-full max-w-lg h-56 bg-slate-900/40 border border-pink-900/20 rounded-[2.5rem] flex items-end justify-center pb-8 overflow-hidden backdrop-blur-sm shadow-xl">
            <div className="absolute bottom-0 w-full h-16 bg-emerald-950/40 blur-2xl" />

            <AnimatePresence>
              {showRabbitJoke && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: -50, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.8 }}
                  className="absolute top-8 px-8 py-5 bg-pink-950/90 border border-pink-800/50 rounded-3xl text-pink-100 text-base md:text-lg font-medium shadow-[0_0_30px_rgba(244,114,182,0.15)] z-20 text-center w-[85%]"
                >
                  {rabbitJoke}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              whileHover={{ y: -15 }}
              whileTap={{ scale: 0.9 }}
              onClick={pokeRabbits}
              className="text-6xl cursor-pointer z-10 flex gap-4 drop-shadow-[0_0_15px_rgba(244,114,182,0.3)] transition-transform"
            >
              🐰 🐇 🐰
            </motion.div>
          </div>
        </motion.section>

        {/* GUIDED BREATHING */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center py-20"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-amber-100/90">
              Sync With The Forest
            </h2>
            <p className="text-slate-400 mt-4 font-light text-lg max-w-lg mx-auto">
              When the pain flares up, let the glowing core guide your breath.
              Imagine my hand holding yours.
            </p>
          </div>

          <div
            className="relative flex items-center justify-center w-80 h-80 cursor-pointer"
            onClick={() => setIsBreathing(!isBreathing)}
          >
            <motion.div
              animate={{
                scale: isBreathing ? [1, 2, 1] : 1,
                opacity: isBreathing ? [0.05, 0.3, 0.05] : 0.05,
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-full h-full border-2 border-amber-500/40 rounded-full"
            />
            <motion.div
              animate={{
                scale: isBreathing ? [1, 1.5, 1] : 1,
                opacity: isBreathing ? [0.2, 0.6, 0.2] : 0.15,
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.2,
              }}
              className="absolute w-56 h-56 bg-amber-900/40 blur-2xl rounded-full"
            />
            <div className="relative z-10 flex flex-col items-center gap-4 text-amber-200/80">
              {isBreathing ? (
                <Wind className="w-10 h-10 animate-pulse text-amber-400" />
              ) : (
                <Star className="w-10 h-10 text-amber-500/60" />
              )}
              <span className="text-sm uppercase tracking-[0.4em] font-bold">
                {isBreathing ? "Inhale... Exhale..." : "Tap to Breathe"}
              </span>
            </div>
          </div>
        </motion.section>

        {/* NEW: THE CHRONICLE OF PROMISES */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-slate-900/30 border border-slate-700/50 rounded-[3rem] p-12 md:p-20 space-y-12 backdrop-blur-md relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-3 h-full bg-gradient-to-b from-emerald-800 via-indigo-800 to-transparent" />

          <div className="flex flex-col items-center text-center gap-6 border-b border-slate-800 pb-10">
            <Map className="w-12 h-12 text-emerald-600/70" />
            <h2 className="text-4xl font-serif text-slate-100">
              My Immutable Vows
            </h2>
            <p className="text-slate-400 font-light text-lg">
              Not just for today, but for every timeline.
            </p>
          </div>

          <div className="space-y-10 pl-4 md:pl-8">
            {[
              "I will never ask you to rush your healing just to make things 'normal' again.",
              "I will look at you with the exact same adoration when you are sick in bed as I do when you are dressed up.",
              "I will absorb your venting, your silence, and your tears without ever making you feel like a burden.",
              "I am building my future with you in mind. Every step forward I take, I take to ensure we have a beautiful life together.",
              "I am yours. In sickness, in health, in chaos, and in the quietest, darkest nights.",
            ].map((text, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="flex gap-6 items-start"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-600/70 mt-3 flex-shrink-0" />
                <p className="text-slate-300 font-light text-xl md:text-2xl leading-relaxed">
                  {text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* THE FINAL DECLARATION */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-8 pb-32 pt-10"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Heart className="w-12 h-12 text-red-900/80 fill-red-900/80 mx-auto drop-shadow-[0_0_15px_rgba(185,28,28,0.5)]" />
          </motion.div>
          <h2 className="text-3xl font-serif text-slate-200">
            Close your eyes and rest.
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-light italic">
            "I built this entire sanctuary just for you, Orpi. Because sometimes
            my voice isn't enough to show you how deeply I care. Take your time,
            heal at your own pace, and know that my heart is permanently
            anchored to yours."
          </p>
          <div className="pt-12">
            <p className="text-sm text-slate-500 uppercase tracking-[0.5em] font-medium">
              — Forever Yours, Anim
            </p>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
