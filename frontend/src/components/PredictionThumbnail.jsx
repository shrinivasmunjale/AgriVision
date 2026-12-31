'use client'

import { useState } from 'react'
import Image from 'next/image'
import { getImageUrl, shouldUnoptimizeImage } from '@/lib/api'

export default function PredictionThumbnail({
  src,
  alt,
  className = 'object-cover',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
}) {
  const [failed, setFailed] = useState(false)
  const resolvedSrc = failed ? '/placeholder-leaf.png' : getImageUrl(src)

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized={shouldUnoptimizeImage(resolvedSrc)}
      className={className}
      onError={() => setFailed(true)}
    />
  )
}
