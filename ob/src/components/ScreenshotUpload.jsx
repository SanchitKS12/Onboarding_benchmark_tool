import { useState } from 'react'

// Phase 1: preview only. Phase 2: upload to Supabase Storage and save in the screenshots table.
export default function ScreenshotUpload() {
  const [files, setFiles] = useState([])
  return (
    <div className="field">
      <label>Onboarding screenshots (optional)</label>
      <input type="file" accept="image/*" multiple
        onChange={(e) => setFiles([...e.target.files].map((f) => ({ name: f.name, url: URL.createObjectURL(f) })))} />
      <div className="thumbs">{files.map((f) => <img key={f.url} src={f.url} alt={f.name} />)}</div>
    </div>
  )
}
