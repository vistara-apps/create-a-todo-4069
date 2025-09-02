import React, { useRef } from 'react'
import { Download, Upload } from 'lucide-react'

const ExportImportButtons = ({ onExport, onImport }) => {
  const fileInputRef = useRef(null)
  
  const handleImportClick = () => {
    fileInputRef.current.click()
  }
  
  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    
    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result)
        onImport(data)
      } catch (error) {
        alert('Invalid file format. Please upload a valid JSON file.')
        console.error('Import error:', error)
      }
    }
    reader.readAsText(file)
    
    // Reset file input
    e.target.value = null
  }
  
  return (
    <div className="flex gap-2 justify-end mb-4">
      <button
        onClick={onExport}
        className="flex items-center gap-1 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs transition-all duration-200"
        aria-label="Export todos"
        title="Export todos"
      >
        <Download size={14} />
        <span>Export</span>
      </button>
      
      <button
        onClick={handleImportClick}
        className="flex items-center gap-1 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs transition-all duration-200"
        aria-label="Import todos"
        title="Import todos"
      >
        <Upload size={14} />
        <span>Import</span>
      </button>
      
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".json"
        className="hidden"
        aria-hidden="true"
      />
    </div>
  )
}

export default ExportImportButtons

