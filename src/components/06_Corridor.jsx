import Gallery from "./07_Gallery";

export default function Corridor({
  question,
  answer,
  handleAnswer,
  podStatus,
  setPodStatus,
  team,
}) {
  return (
    <div className="flex flex-col justify-center items-center py-4 bg-blue-500 rounded-xl w-[96%]">
      <h1 className="text-xl font-bold mb-1">Corridor</h1>
      {/* Render Gallery here */}
      <Gallery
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
