const ChoiceOption = ({ questionId, option, checked, onAnswer }) => (
  <label className="choice-option">
    <input
      type="radio"
      name={`question-${questionId}`}
      value={option.value}
      checked={checked}
      onChange={() => onAnswer(questionId, option.value)}
    />
    {option.label}
  </label>
);
export default ChoiceOption;