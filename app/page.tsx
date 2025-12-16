import NfcPanel from '../components/NfcPanel'

export default function Home() {
  return (
    <div>
      <h1>NFC Reader / Writer</h1>
      <p>Use the panel below to read from or write to an NFC tag (Web NFC required).</p>
      <NfcPanel />
    </div>
  )
}
