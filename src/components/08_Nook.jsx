import SecretRoom from "./09_SecretRoom";

export default function Nook({
  question,
  answer,
  handleAnswer,
  podStatus,
  setPodStatus,
  team,
}) {
  return (
    <div className="flex flex-col justify-center items-center py-4 bg-violet-500 rounded-xl w-[96%]">
      <h1 className="text-xl font-bold mb-1">Nook</h1>
      {/* Render SecretRoom here */}
      <SecretRoom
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
