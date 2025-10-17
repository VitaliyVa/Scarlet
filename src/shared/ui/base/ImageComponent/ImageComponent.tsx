import Image, { type StaticImageData } from 'next/image'

interface ImageComponentProps {
  src: StaticImageData | string
  alt: string
  width: number
  height: number
  className?: string
  imageClassName?: string
  onLoad?: () => void
}

export function ImageComponent({
  src,
  alt,
  width,
  height,
  className,
  imageClassName,
  onLoad,
}: ImageComponentProps) {
  return (
    <div className={`relative ${className}`} style={{ maxWidth: width, maxHeight: height }}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className={`relative z-10 ${imageClassName}`}
        onLoad={onLoad}
      />
    </div>
  )
}
