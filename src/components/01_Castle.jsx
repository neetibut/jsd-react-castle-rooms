import Tower from "./02_Tower";

export default function Castle({
  question,
  answer,
  handleAnswer,
  podStatus,
  setPodStatus,
  team,
}) {
  return (
    <div className="flex flex-col justify-center items-center py-6 px-3 sm:px-6 bg-red-500 rounded-2xl w-full max-w-6xl shadow-2xl">
      <h1 className="text-xl font-bold mb-2">Castle</h1>
      <Tower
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
