import { useState } from "react";

export default function DatePickerComp({ onPickDate }) {
  const [value, setValue] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!value) return;
    onPickDate(value);
  }

  return (
    <form onSubmit={submit} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <input type="date" value={value} onChange={(e) => setValue(e.target.value)} />
      <button type="submit">View</button>
    </form>
  );
}
