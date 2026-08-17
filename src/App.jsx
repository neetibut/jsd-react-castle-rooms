import { useState } from "react";
import Castle from "./components/01_Castle";
import PokemonApi from "./components/10_PokemonApi";

export default function App() {
  // declare React's state variable
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isReinforced, setIsReinforced] = useState(false);
  const [team, setTeam] = useState(["pikachu"]);
  const [podStatus, setPodStatus] = useState("none");
  const [buildProgress, setBuildProgress] = useState(0);

  const godPokemonList = ["arceus", "rayquaza", "mewtwo"];
  const godInTeam = team.find((name) => godPokemonList.includes(name));
  const isGodPrayer = answer.toLowerCase().includes("help god") || answer.toLowerCase().includes("god");
  const isNormalHelp = answer.toLowerCase().includes("help");

  const handleAddPokemon = () => {
    // คลังรายชื่อโปเกมอนสำหรับสุ่ม (รวม 3 โปเกมอนระดับพระเจ้า)
    const pokemonPool = [
      "arceus",      // 👑 เทพพระเจ้าผู้สร้างโลกโปเกมอน
      "rayquaza",    // 👑 เทพมังกรฟ้า
      "mewtwo",      // 👑 เทพพลังจิต
      "bulbasaur",
      "charmander",
      "squirtle",
      "eevee",
      "snorlax",
      "gengar",
      "lucario",
      "jigglypuff",
      "dragonite",
      "psyduck",
      "meowth",
      "gyarados",
      "lapras",
      "ditto",
      "vaporeon",
      "jolteon",
      "flareon",
      "togepi",
      "wobbuffet",
      "charizard",
      "blastoise",
      "venusaur",
      "mew",
      "alakazam",
    ];

    if (team.length < 4) {
      let randomPokemon;

      // ⚡ ถ้าสวดอ้อนวอนว่า "help god" มีโอกาส 80% ที่จะสุ่มได้โปเกมอนระดับพระเจ้าทันที!
      if (isGodPrayer) {
        const availableGods = godPokemonList.filter((name) => !team.includes(name));
        if (availableGods.length > 0 && Math.random() < 0.8) {
          randomPokemon = availableGods[Math.floor(Math.random() * availableGods.length)];
        }
      }

      // ถ้าไม่ได้เทพ หรือเป็นการสุ่มแบบปกติ -> สุ่มจากคลังทั้งหมด
      if (!randomPokemon) {
        const available = pokemonPool.filter((name) => !team.includes(name));
        const randomIndex = Math.floor(Math.random() * available.length);
        randomPokemon = available[randomIndex];
      }

      if (randomPokemon) {
        setTeam((prev) => [...prev, randomPokemon]);
      }
    }
  };

  const handleBuildPod = () => {
    setPodStatus("building");
    setBuildProgress(0);

    const interval = setInterval(() => {
      setBuildProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setPodStatus("ready");
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleQuestion = (e) => {
    console.log(e);
    setQuestion(e.target.value);
  };

  const handleAnswer = (e) => {
    console.log(e);
    setAnswer(e.target.value);
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-900 text-white pt-10 pb-16 px-4 sm:px-8 gap-y-4 w-full">
      <p className="text-xl font-bold text-yellow-300">Outside the Castle</p>
      <p className="text-sm font-bold">Pokemon Outside the Castle</p>

      {!isReinforced ? (
        <>
          <PokemonApi hasBorder={false} />

          {/* สวดอ้อนวอน Help God -> แสดงปุ่มอัญเชิญพลังพระเจ้า */}
          {isGodPrayer ? (
            <div className="flex flex-col items-center gap-2 mt-2">
              <p className="text-amber-300 font-extrabold text-base animate-pulse">
                ⚡ Divine signal "HELP GOD" received! Gods are listening! 🙏
              </p>
              <button
                onClick={() => setIsReinforced(true)}
                className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 active:scale-95 text-slate-950 font-black py-2.5 px-6 rounded-lg shadow-lg transition-all cursor-pointer border border-yellow-200"
              >
                ⚡ Call Divine Reinforcements! (โอกาสออกพระเจ้าสูง!)
              </button>
            </div>
          ) : isNormalHelp ? (
            <div className="flex flex-col items-center gap-2 mt-2">
              <p className="text-yellow-400 font-bold text-base">
                Help signal received from inside!
              </p>
              <button
                onClick={() => setIsReinforced(true)}
                className="bg-blue-500 hover:bg-blue-600 active:scale-95 text-white font-bold py-2.5 px-6 rounded-lg shadow-md transition-all cursor-pointer"
              >
                Call for Reinforcements!
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <div className="flex flex-col items-center gap-4 mt-2">
          {podStatus === "none" && (
            <div className="flex flex-col items-center gap-4">
              {/* แสดงโปเกมอนที่มีในทีมปัจจุบัน (ตัวแรกคือ Pikachu เสมอ) */}
              <div className="flex flex-wrap gap-4 sm:gap-6 items-center justify-center">
                {team.map((name) => (
                  <PokemonApi
                    key={name}
                    defaultPokemon={name}
                    hasBorder={false}
                    imageSize="h-16 w-16"
                  />
                ))}
              </div>

              {/* ⚡ พลังเทพ: ถ้าสุ่มได้โปเกมอนระดับพระเจ้า (God Tier) จะมีปุ่มพาหนีออกทันที */}
              {godInTeam && (
                <div className="flex flex-col items-center gap-2 p-3 bg-amber-500/20 border-2 border-amber-400 rounded-2xl animate-pulse">
                  <p className="text-amber-300 font-extrabold text-sm sm:text-base">
                    👑 GOD TIER SUMMONED: {godInTeam.toUpperCase()}!
                  </p>
                  <button
                    onClick={() => setPodStatus("escaped")}
                    className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-500 hover:to-yellow-500 active:scale-95 text-slate-950 font-black py-3 px-8 rounded-xl shadow-xl transition-all cursor-pointer text-base sm:text-lg animate-bounce border border-yellow-200"
                  >
                    ✨ God Power: Instant Escape! (พาหนีทันที ⚡)
                  </button>
                </div>
              )}

              {/* ถ้ายังไม่ครบ 4 ตัว ให้แสดงปุ่มกดสุ่มเพิ่มทีละตัว */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                {team.length < 4 && (
                  <button
                    onClick={handleAddPokemon}
                    className="bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white font-bold py-2.5 px-6 rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-2 text-base"
                  >
                    🎲 Random Reinforcements ({team.length}/4)
                  </button>
                )}

                {team.length >= 4 && (
                  <button
                    onClick={handleBuildPod}
                    className="bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all cursor-pointer text-lg animate-bounce"
                  >
                    🚀 Build Escape Pod!
                  </button>
                )}
              </div>
            </div>
          )}

          {podStatus === "building" && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
              <div className="border-2 border-yellow-500 rounded-2xl bg-slate-900 p-8 flex flex-col items-center gap-4 w-80 shadow-2xl">
                <p className="text-yellow-400 font-bold text-xl">
                  Building Escape Pod...
                </p>

                <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700">
                  <div
                    className="bg-yellow-400 h-full transition-all duration-200"
                    style={{ width: `${buildProgress}%` }}
                  />
                </div>

                <p className="text-white font-bold text-xl">{buildProgress}%</p>
              </div>
            </div>
          )}

          {podStatus === "ready" && (
            <div className="border-2 border-yellow-500 rounded-2xl bg-slate-900/90 p-6 flex flex-col items-center gap-3 shadow-lg">
              <p className="text-yellow-400 font-bold text-base">
                All aboard the Escape Pod!
              </p>
              <div className="flex gap-4 sm:gap-6 items-center justify-center">
                {team.map((name) => (
                  <PokemonApi
                    key={name}
                    defaultPokemon={name}
                    hasBorder={false}
                    imageSize="h-16 w-16"
                  />
                ))}
              </div>
            </div>
          )}

          {/* สถานะ 4: หนีออกมาข้างนอกสำเร็จ -> แสดงทั้งทีม (รวม Koffing) ฉลองข้างนอก (ข้อ 9) */}
          {podStatus === "escaped" && (
            <div className="border-4 border-emerald-500 rounded-3xl bg-slate-900 p-6 flex flex-col items-center gap-4 shadow-2xl">
              <p className="text-emerald-400 font-extrabold text-xl animate-pulse">
                🎉 Rescue Successful! Everyone is safe! 🎊
              </p>
              <div className="flex flex-wrap gap-4 sm:gap-6 items-center justify-center">
                {[...team, "koffing"].map((name) => (
                  <PokemonApi
                    key={name}
                    defaultPokemon={name}
                    hasBorder={false}
                    imageSize="h-16 w-16"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <p className="text-purple-300">
        Message for Secret Room:{" "}
        <span className="font-semibold text-white">
          {question ? `✅ ${question}` : "⏳ Waiting for a message..."}
        </span>
      </p>

      <textarea
        value={question}
        onChange={handleQuestion}
        className="bg-white text-black rounded px-2 py-1"
        placeholder="Type your message here..."
      />

      <p className="text-green-300">
        Reply from the Secret Room:{" "}
        <span className="font-semibold text-white">
          {answer ? `✅ ${answer}` : "⏳ Waiting for a message..."}
        </span>
      </p>

      <Castle
        question={question}
        answer={answer}
        handleAnswer={handleAnswer}
        podStatus={podStatus}
        setPodStatus={setPodStatus}
        team={team}
      />
    </div>
  );
}
