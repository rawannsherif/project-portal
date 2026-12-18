import { useSettings } from '../context/SettingsContext';

export default function SettingsPage() {
  const { compact, setCompact } = useSettings();
  return (
    <section>
      <h1>Settings</h1>
      <label className="toggle">
        <input type="checkbox" checked={compact} onChange={(event) => setCompact(event.target.checked)} />
        Compact list
      </label>
      <p>Show a shorter project list without descriptions and owner names.</p>
    </section>
  );
}
