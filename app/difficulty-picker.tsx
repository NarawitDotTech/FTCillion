import {useId} from "react";
import {difficultyNames, type Difficulty} from "../lib/deck";

export function DifficultyPicker({value, onChange, disabled = false}: {
  value: Difficulty;
  onChange: (value: Difficulty) => void;
  disabled?: boolean;
}) {
  const name = useId();
  return <fieldset className="difficulty-picker" disabled={disabled}>
    <legend>Difficulty</legend>
    <div className="difficulty-options">{(["easy", "hard"] as const).map(mode =>
      <label key={mode}>
        <input type="radio" name={name} checked={value === mode} onChange={() => onChange(mode)}/>
        <span><strong>{difficultyNames[mode]}</strong>
          <span>{mode === "easy" ? "FTC seasons & events" : "Technical engineering"}</span>
        </span>
      </label>
    )}</div>
  </fieldset>;
}
