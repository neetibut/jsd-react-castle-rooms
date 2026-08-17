import Nook from "./08_Nook";

export default function Gallery({
  question,
  answer,
  handleAnswer,
  podStatus,
  setPodStatus,
  team,
}) {
  return (
    <div className="flex flex-col justify-center items-center py-4 bg-indigo-500 rounded-xl w-[96%]">
      <h1 className="text-xl font-bold mb-1">Gallery</h1>
      {/* Render Nook here */}
      <Nook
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
