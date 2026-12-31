import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'AgriVision AI - Tomato Leaf Disease Detection'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px',
          background: 'linear-gradient(135deg, #0B2B1E 0%, #1B4332 55%, #0F231B 100%)',
          color: '#F5F7F6',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '28px',
          }}
        >
          <div
            style={{
              width: '18px',
              height: '18px',
              borderRadius: '999px',
              background: '#34A65F',
            }}
          />
          <span
            style={{
              fontSize: '28px',
              fontWeight: 700,
              color: '#A2F4C8',
              letterSpacing: '0.02em',
            }}
          >
            AgriVision AI
          </span>
        </div>
        <div
          style={{
            fontSize: '62px',
            fontWeight: 800,
            lineHeight: 1.1,
            maxWidth: '920px',
            marginBottom: '24px',
          }}
        >
          Tomato Leaf Disease Detection
        </div>
        <div
          style={{
            fontSize: '28px',
            lineHeight: 1.4,
            color: '#C7D3CC',
            maxWidth: '860px',
          }}
        >
          Upload a tomato leaf photo to identify common diseases, explore symptom guides, and download PDF reports.
        </div>
        <div
          style={{
            marginTop: '44px',
            fontSize: '22px',
            color: '#34A65F',
            fontWeight: 600,
          }}
        >
          agrivisioncare.tech
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
