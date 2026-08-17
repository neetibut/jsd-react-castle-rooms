import Chamber from "./03_Chamber";

export default function Tower({
  question,
  answer,
  handleAnswer,
  podStatus,
  setPodStatus,
  team,
}) {

  return (
    <div className="flex flex-col justify-center items-center py-4 bg-orange-500 rounded-xl w-[96%]">
      <h1 className="text-xl font-bold mb-1">Tower</h1>
      {/* Render Chamber here */}
      <Chamber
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
