export default function AuroraBanner() {
  return (
    <div style={{
      height: 50,
      position: 'relative',
      overflow: 'hidden',
      background: '#0a1a0e',
    }}>
      {/* Blob 1 */}
      <div style={{
        position: 'absolute',
        top: '-40px',
        left: '10%',
        width: 320,
        height: 200,
        borderRadius: '50%',
        background: '#22c55e',
        filter: 'blur(72px)',
        opacity: 0.45,
      }} />

      {/* Blob 2 */}
      <div style={{
        position: 'absolute',
        top: '-20px',
        right: '15%',
        width: 260,
        height: 180,
        borderRadius: '50%',
        background: '#065f46',
        filter: 'blur(80px)',
        opacity: 0.6,
      }} />

      {/* Blob 3 menor */}
      <div style={{
        position: 'absolute',
        bottom: '-30px',
        left: '40%',
        width: 180,
        height: 140,
        borderRadius: '50%',
        background: '#16a34a',
        filter: 'blur(60px)',
        opacity: 0.35,
      }} />

      {/* Fade para baixo */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '60%',
        background: 'linear-gradient(to bottom, transparent, #1a1a1b)',
      }} />
    </div>
  )
}