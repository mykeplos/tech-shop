import { useState, type ImgHTMLAttributes } from 'react'

type FallbackImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'onError'> & {
  src: string
  fallbackSrc: string
}

/** Renders `src` and swaps to `fallbackSrc` if it fails to load. */
export function FallbackImage({ src, fallbackSrc, alt = '', ...props }: FallbackImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const currentSrc = failedSrc === src ? fallbackSrc : src

  return (
    <img
      {...props}
      src={currentSrc}
      alt={alt}
      onError={() => {
        if (currentSrc !== fallbackSrc) setFailedSrc(src)
      }}
    />
  )
}
