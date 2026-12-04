const ChoiceOption = ({ questionId, option, onAnswer }) => (
  <label className="choice-option">
    <input
      type="radio"
      name={`question-${questionId}`}
      value={option.value}
      onChange={() => onAnswer(questionId, option.value)}
    />
    {option.label}
  </label>
);
export default ChoiceOption;