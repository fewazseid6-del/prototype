'use client'

import { useState, useRef } from 'react'

export default function NfcPanel() {
  const [supported] = useState<boolean>(typeof window !== 'undefined' && (('NDEFReader' in window) || ('NDEFWriter' in window)))
  const [log, setLog] = useState<string[]>([])
  const readerRef = useRef<any>(null)

  const pushLog = (s: string) => setLog(l => [new Date().toLocaleTimeString() + ' - ' + s, ...l].slice(0, 30))

  async function startScan() {
    if (!('NDEFReader' in window)) {
      pushLog('Web NFC not supported in this browser')
      return
    }

    try {
      const ndef = new (window as any).NDEFReader()
      readerRef.current = ndef
      pushLog('Requesting permission to scan...')
      await ndef.scan()
      pushLog('Scan started — bring tag close')
      ndef.onreadingerror = () => pushLog('Reading error')
      ndef.onreading = (event: any) => {
        const records = Array.from(event.message.records || []) as any[]
        if (records.length === 0) {
          pushLog('No records found')
          return
        }
        for (const r of records) {
          try {
            let text = ''
            const recordType = (r as any).recordType
            if (recordType === 'text') {
              const textDecoder = new TextDecoder((r as any).encoding || 'utf-8')
              const payload = (r as any).data
              const buf = payload instanceof DataView ? payload.buffer : payload
              text = textDecoder.decode(buf)
            } else if (recordType === 'url') {
              text = (r as any).data || (r as any).url || ''
            } else {
              text = JSON.stringify(r)
            }
            pushLog('Read: ' + text)
          } catch (e) {
            pushLog('Error parsing record: ' + String(e))
          }
        }
      }
    } catch (err) {
      pushLog('Scan failed: ' + String(err))
    }
  }

  async function stopScan() {
    try {
      if (readerRef.current && typeof readerRef.current.stop === 'function') {
        readerRef.current.stop()
        pushLog('Scan stopped')
      } else {
        pushLog('No active scan to stop')
      }
    } catch (err) {
      pushLog('Error stopping scan: ' + String(err))
    }
  }

  async function writeText() {
    if (!('NDEFWriter' in window) && !('NDEFReader' in window)) {
      pushLog('Web NFC write not supported')
      return
    }

    const data = (document.getElementById('writeText') as HTMLInputElement)?.value || 'Hello NFC'
    try {
      const data = (document.getElementById('writeText') as HTMLInputElement)?.value || 'Hello NFC'
      const WriterCtor: any = (window as any).NDEFWriter || (window as any).NDEFReader || null
      let writerInstance: any = null
      if (WriterCtor) {
        writerInstance = new WriterCtor()
      }
      pushLog('Requesting permission to write...')
      if (writerInstance && typeof writerInstance.write === 'function') {
        await writerInstance.write({ records: [{ recordType: 'text', data }] })
        pushLog('Write successful: ' + data)
      } else {
        pushLog('Write API not available on this platform')
      }
    } catch (err) {
      pushLog('Write failed: ' + String(err))
    }
  }

  return (
    <div style={{ maxWidth: 800 }}>
      <div style={{ marginBottom: 12 }}>
        <strong>Web NFC supported:</strong> {supported ? 'Yes' : 'No'}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={startScan}>Start Scan</button>
        <button onClick={stopScan}>Stop Scan</button>
      </div>

      <div style={{ marginBottom: 12 }}>
        <input id="writeText" defaultValue="Hello NFC" style={{ width: '60%', marginRight: 8 }} />
        <button onClick={writeText}>Write Text</button>
      </div>

      <div style={{ borderTop: '1px solid #ddd', paddingTop: 12 }}>
        <h3>Log</h3>
        <div style={{ maxHeight: 300, overflow: 'auto', background: '#fafafa', padding: 8 }}>
          {log.map((l, i) => (
            <div key={i} style={{ fontFamily: 'monospace', fontSize: 12 }}>{l}</div>
          ))}
        </div>
      </div>
    </div>
  )
}
