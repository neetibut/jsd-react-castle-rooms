import PokemonApi from "./10_PokemonApi";

export default function SecretRoom({
  question,
  answer,
  handleAnswer,
  podStatus,
  setPodStatus,
  team = ["pikachu", "bulbasaur", "charmander", "squirtle"],
}) {
  return (
    <div className="flex flex-col justify-center items-center py-6 px-4 gap-y-4 bg-gray-700 rounded-xl w-full">
      <h1 className="text-xl font-bold">SecretRoom</h1>

    
      {podStatus === "escaped" ? (
        <div className="flex flex-col items-center gap-1 my-4 text-center">
          <p className="text-green-400 font-bold text-xl">
            The prisoner has escaped!
          </p>
          <p className="text-slate-400 italic text-sm">
            The Secret Room is empty.
          </p>
        </div>
      ) : (
        <>
          
          <PokemonApi
            defaultPokemon="koffing"
            title={
              podStatus === "entered"
                ? "Entering the pod..."
                : "A prisoner is trapped here!"
            }
          />

         
          {podStatus === "ready" && (
            <div className="flex flex-col items-center gap-2">
              <p className="text-purple-300 animate-pulse text-sm font-semibold">
                You sense something just outside
              </p>
              <button
                onClick={() => setPodStatus("inside")}
                className="bg-purple-600 hover:bg-purple-700 active:scale-95 text-white font-bold py-2.5 px-6 rounded-lg shadow-md transition-all cursor-pointer"
              >
                Call the Pod!
              </button>
            </div>
          )}

          {(podStatus === "inside" || podStatus === "entered") && (
            <div className="flex flex-col items-center gap-3">
              <div className="border-2 border-yellow-500 rounded-2xl bg-slate-900/90 p-4 flex flex-col items-center gap-2 shadow-lg">
                <p className="text-yellow-400 font-bold text-sm">
                  The Escape Pod is here!
                </p>
                <div className="flex gap-2 sm:gap-4 items-center justify-center">
                  {team.map((name) => (
                    <PokemonApi
                      key={name}
                      defaultPokemon={name}
                      hasBorder={false}
                      imageSize="h-12 w-12"
                    />
                  ))}
                </div>

                
                {podStatus === "entered" && (
                  <div className="flex flex-col items-center border-t border-slate-700 pt-2 w-full mt-1">
                    <PokemonApi
                      defaultPokemon="koffing"
                      hasBorder={false}
                      imageSize="h-12 w-12"
                    />
                    <span className="text-xs bg-emerald-900/80 text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-500 mt-1">
                      ✅ Koffing
                    </span>
                  </div>
                )}
              </div>

             
              {podStatus === "inside" && (
                <button
                  onClick={() => setPodStatus("entered")}
                  className="bg-blue-500 hover:bg-blue-600 active:scale-95 text-white font-bold py-2.5 px-6 rounded-lg shadow-md transition-all cursor-pointer"
                >
                  Enter the Pod!
                </button>
              )}

              
              {podStatus === "entered" && (
                <button
                  onClick={() => setPodStatus("escaped")}
                  className="bg-yellow-400 hover:bg-yellow-500 active:scale-95 text-slate-950 font-bold py-2.5 px-6 rounded-lg shadow-md transition-all cursor-pointer"
                >
                  Transport Outside!
                </button>
              )}
            </div>
          )}
        </>
      )}

      <p className="text-purple-300">
        Message for Secret Room:{" "}
        <span className="text-yellow-300">
          {question ? `✅ ${question}` : "⏳ Waiting for a message..."}
        </span>
      </p>
      <textarea
        value={answer}
        onChange={handleAnswer}
        className="bg-white text-black rounded px-2 py-1"
        placeholder="Type your message here..."
      />
      <p className="text-green-300">
        Reply to the outside:{" "}
        <span className="text-sky-300">
          {answer ? `✅ ${answer}` : "⏳ Waiting for a reply..."}
        </span>
      </p>
    </div>
  );
}
