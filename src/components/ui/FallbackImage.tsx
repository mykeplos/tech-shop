import { useState, type ImgHTMLAttributes } from 'react'

type FallbackImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'onError'> & {
  src: string
  fallbackSrc: string
  /** Class used instead of `className` once the fallback is shown (e.g. contain + padding for icons) */
  fallbackClassName?: string
}

/** Renders `src` and swaps to `fallbackSrc` if it fails to load. */
export function FallbackImage({ src, fallbackSrc, fallbackClassName, className, alt = '', ...props }: FallbackImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const failed = failedSrc === src
  const currentSrc = failed ? fallbackSrc : src

  return (
    <img
      {...props}
      src={currentSrc}
      alt={alt}
      className={failed && fallbackClassName ? fallbackClassName : className}
      onError={() => {
        if (currentSrc !== fallbackSrc) setFailedSrc(src)
      }}
    />
  )
}
