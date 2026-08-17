import Room from "./04_Room";

export default function Chamber({
  question,
  answer,
  handleAnswer,
  podStatus,
  setPodStatus,
  team,
}) {
  return (
    <div className="flex flex-col justify-center items-center py-4 bg-yellow-400 rounded-xl w-[96%] text-slate-900">
      <h1 className="text-xl font-bold mb-1">Chamber</h1>
      {/* Render Room here */}
      <Room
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
