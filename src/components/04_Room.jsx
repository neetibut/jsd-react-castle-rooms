import Hall from "./05_Hall";

export default function Room({
  question,
  answer,
  handleAnswer,
  podStatus,
  setPodStatus,
  team,
}) {
  return (
    <div className="flex flex-col justify-center items-center py-4 bg-green-500 rounded-xl w-[96%]">
      <h1 className="text-xl font-bold mb-1">Room</h1>
      {/* Render Hall here */}
      <Hall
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
