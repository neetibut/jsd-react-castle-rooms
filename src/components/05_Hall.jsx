import Corridor from "./06_Corridor";

export default function Hall({
  question,
  answer,
  handleAnswer,
  podStatus,
  setPodStatus,
  team,
}) {
  return (
    <div className="flex flex-col justify-center items-center py-4 bg-emerald-500 rounded-xl w-[96%]">
      <h1 className="text-xl font-bold mb-1">Hall</h1>
      {/* Render Corridor here */}
      <Corridor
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
