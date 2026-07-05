'use client'

import { useEffect, useRef, useState } from 'react'
import { useScroll, useTransform, motion } from 'framer-motion'

const TOTAL_FRAMES = 70
const FRAME_PATH = '/frames/Smoothly_transition_from_202602030023_v0cah_{index}.jpg'

interface TextOverlay {
    range: [number, number] // [start%, end%]
    heading: string
    subtext: string
    align: 'left' | 'center' | 'right'
}

const textOverlays: TextOverlay[] = [
    {
        range: [0, 20],
        heading: 'AURUM.',
        subtext: 'Forged in precision.',
        align: 'center',
    },
    {
        range: [22, 45],
        heading: 'Chronograph Performance.',
        subtext: 'Built for motion.',
        align: 'left',
    },
    {
        range: [55, 75],
        heading: 'Layered Engineering.',
        subtext: 'Every detail revealed.',
        align: 'right',
    },
    {
        range: [85, 100],
        heading: 'Assembled. Ready.',
        subtext: 'Scroll back to replay.',
        align: 'center',
    },
]

// Extract OverlayItem to separate component to strictly follow Rules of Hooks
// useTransform must be called at the top level of a component, not inside a loop/map
const OverlayItem = ({
    overlay,
    index,
    scrollYProgress
}: {
    overlay: TextOverlay;
    index: number;
    scrollYProgress: any
}) => {
    // Calculate opacity for text overlays based on scroll position
    const opacity = useTransform(scrollYProgress, (latest: number) => {
        const percent = latest * 100
        const [start, end] = overlay.range

        // Fade in
        if (percent >= start && percent < start + 5) {
            return (percent - start) / 5
        }
        // Fully visible
        if (percent >= start + 5 && percent <= end - 5) {
            return 1
        }
        // Fade out
        if (percent > end - 5 && percent <= end) {
            return (end - percent) / 5
        }
        return 0
    })

    // Calculate Y transform for subtle animation
    const y = useTransform(scrollYProgress, (latest: number) => {
        const percent = latest * 100
        const [start] = overlay.range

        if (percent >= start && percent < start + 5) {
            return 10 - (percent - start) * 2
        }
        return 0
    })

    return (
        <motion.div
            style={{ opacity, y }}
            className={`
                absolute z-10 px-6 md:px-12 lg:px-20
                ${overlay.align === 'center' ? 'left-1/2 -translate-x-1/2 text-center' : ''}
                ${overlay.align === 'left' ? 'left-0 text-left' : ''}
                ${overlay.align === 'right' ? 'right-0 text-right' : ''}
                ${index === 0 || index === 3 ? 'top-1/2 -translate-y-1/2' : 'top-[15%]'}
            `}
        >
            <h2 className="aurum-heading text-4xl md:text-6xl lg:text-7xl text-white/90 mb-2 md:mb-4">
                {overlay.heading}
            </h2>
            <p className="aurum-subtext text-sm md:text-base lg:text-lg max-w-md">
                {overlay.subtext}
            </p>
        </motion.div>
    )
}

export default function WatchScroll() {
    const containerRef = useRef<HTMLDivElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [images, setImages] = useState<HTMLImageElement[]>([])
    const [imagesLoaded, setImagesLoaded] = useState(false)
    const [loadingProgress, setLoadingProgress] = useState(0)
    const currentFrameRef = useRef(0)

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    })

    // Preload all images
    useEffect(() => {
        const loadImages = async () => {
            const imagePromises: Promise<HTMLImageElement>[] = []

            for (let i = 0; i < TOTAL_FRAMES; i++) {
                const promise = new Promise<HTMLImageElement>((resolve, reject) => {
                    const img = new Image()
                    img.onload = () => {
                        setLoadingProgress((prev) => prev + 1)
                        resolve(img)
                    }
                    img.onerror = () => {
                        console.error(`Failed to load frame ${i}`)
                        reject(new Error(`Failed to load frame ${i}`))
                    }
                    // Pad index with leading zeros (e.g., 0 -> 000, 1 -> 001)
                    const paddedIndex = i.toString().padStart(3, '0')
                    img.src = FRAME_PATH.replace('{index}', paddedIndex)
                })
                imagePromises.push(promise)
            }

            try {
                const loadedImages = await Promise.all(imagePromises)
                setImages(loadedImages)
                setImagesLoaded(true)
            } catch (error) {
                console.error('Error loading images:', error)
            }
        }

        loadImages()
    }, [])

    // Handle canvas drawing
    useEffect(() => {
        if (!imagesLoaded || !canvasRef.current || images.length === 0) return

        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const handleResize = () => {
            const dpr = window.devicePixelRatio || 1
            const rect = canvas.getBoundingClientRect()

            canvas.width = rect.width * dpr
            canvas.height = rect.height * dpr

            ctx.scale(dpr, dpr)
            canvas.style.width = `${rect.width}px`
            canvas.style.height = `${rect.height}px`

            drawFrame()
        }

        const drawFrame = () => {
            const canvasWidth = canvas.width / (window.devicePixelRatio || 1)
            const canvasHeight = canvas.height / (window.devicePixelRatio || 1)

            ctx.clearRect(0, 0, canvasWidth, canvasHeight)

            const img = images[currentFrameRef.current]
            if (!img) return

            // Calculate dimensions for "contain" fit
            const imgAspect = img.width / img.height
            const canvasAspect = canvasWidth / canvasHeight

            let drawWidth, drawHeight, offsetX, offsetY

            if (canvasAspect > imgAspect) {
                // Canvas is wider - fit to height
                drawHeight = canvasHeight
                drawWidth = drawHeight * imgAspect
                offsetX = (canvasWidth - drawWidth) / 2
                offsetY = 0
            } else {
                // Canvas is taller - fit to width
                drawWidth = canvasWidth
                drawHeight = drawWidth / imgAspect
                offsetX = 0
                offsetY = (canvasHeight - drawHeight) / 2
            }

            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
        }

        // Subscribe to scroll progress
        const unsubscribe = scrollYProgress.on('change', (latest) => {
            const TURN_POINT = 0.75 // 75% scroll for forward, 25% for fast reverse
            const MAX_FRAME = TOTAL_FRAMES - 1

            let targetFrame
            if (latest <= TURN_POINT) {
                // Forward phase (0 -> 69)
                targetFrame = (latest / TURN_POINT) * MAX_FRAME
            } else {
                // Reverse phase (69 -> 0)
                const reverseProgress = (latest - TURN_POINT) / (1 - TURN_POINT)
                targetFrame = MAX_FRAME - (reverseProgress * MAX_FRAME)
            }

            const frameIndex = Math.min(
                MAX_FRAME,
                Math.max(0, Math.floor(targetFrame))
            )

            if (frameIndex !== currentFrameRef.current) {
                currentFrameRef.current = frameIndex
                requestAnimationFrame(drawFrame)
            }
        })

        handleResize()
        window.addEventListener('resize', handleResize)

        return () => {
            unsubscribe()
            window.removeEventListener('resize', handleResize)
        }
    }, [imagesLoaded, images, scrollYProgress])

    if (!imagesLoaded) {
        return (
            <div className="fixed inset-0 flex flex-col items-center justify-center bg-aurum-black">
                <div className="w-12 h-12 border-2 border-white/20 border-t-white rounded-full animate-spin mb-6"></div>
                <p className="text-white/60 text-sm tracking-wider">
                    Loading AURUM engineering sequence...
                </p>
                <p className="text-white/40 text-xs mt-2">
                    {loadingProgress} / {TOTAL_FRAMES}
                </p>
            </div>
        )
    }

    return (
        <div ref={containerRef} className="relative h-[400vh]">
            {/* Sticky Canvas Container */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full"
                />

                {/* Text Overlays */}
                {textOverlays.map((overlay, index) => (
                    <OverlayItem
                        key={index}
                        overlay={overlay}
                        index={index}
                        scrollYProgress={scrollYProgress}
                    />
                ))}
            </div>
        </div>
    )
}
