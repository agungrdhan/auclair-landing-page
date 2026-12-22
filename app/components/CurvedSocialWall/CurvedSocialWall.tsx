"use client"

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Draggable } from 'gsap/Draggable'
import './curved-social-wall.css'

gsap.registerPlugin(Draggable)

const mediaItems = [
  'https://customer-of2nb3jy5izqzj10.cloudflarestream.com/dd693054b66773f7f1410fce60ab19da/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-of2nb3jy5izqzj10.cloudflarestream.com%2Fdd693054b66773f7f1410fce60ab19da%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false',
  'https://customer-of2nb3jy5izqzj10.cloudflarestream.com/5ce5c7fddf01f055c638f9b9e93bfac7/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-of2nb3jy5izqzj10.cloudflarestream.com%2F5ce5c7fddf01f055c638f9b9e93bfac7%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false',
  'https://customer-of2nb3jy5izqzj10.cloudflarestream.com/fe6af8a93c6e225526f01bf962f0c278/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-of2nb3jy5izqzj10.cloudflarestream.com%2Ffe6af8a93c6e225526f01bf962f0c278%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false',
  'https://customer-of2nb3jy5izqzj10.cloudflarestream.com/c5c9d071096c1ebd859e7ed6878ba9f3/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-of2nb3jy5izqzj10.cloudflarestream.com%2Fc5c9d071096c1ebd859e7ed6878ba9f3%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false',
  'https://customer-of2nb3jy5izqzj10.cloudflarestream.com/9e1f6983468010b8c6e43671c9e37937/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-of2nb3jy5izqzj10.cloudflarestream.com%2F9e1f6983468010b8c6e43671c9e37937%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false',
  'https://customer-of2nb3jy5izqzj10.cloudflarestream.com/3ed194b4cc498a59aa3a7cfe438d060e/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-of2nb3jy5izqzj10.cloudflarestream.com%2F3ed194b4cc498a59aa3a7cfe438d060e%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false',
  'https://customer-of2nb3jy5izqzj10.cloudflarestream.com/c8090af184b49f68354bef6876a49968/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-of2nb3jy5izqzj10.cloudflarestream.com%2Fc8090af184b49f68354bef6876a49968%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false',
  'https://customer-of2nb3jy5izqzj10.cloudflarestream.com/cdb2b884c35c5b8614ba26c7babaaede/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-of2nb3jy5izqzj10.cloudflarestream.com%2Fcdb2b884c35c5b8614ba26c7babaaede%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false',
  'https://customer-of2nb3jy5izqzj10.cloudflarestream.com/098f416cb706bc1f056daa95ed0c8c46/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-of2nb3jy5izqzj10.cloudflarestream.com%2F098f416cb706bc1f056daa95ed0c8c46%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false',
  'https://customer-of2nb3jy5izqzj10.cloudflarestream.com/74ce1fbe7576c80bf8107a15e697fbe8/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-of2nb3jy5izqzj10.cloudflarestream.com%2F74ce1fbe7576c80bf8107a15e697fbe8%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false',
  'https://customer-of2nb3jy5izqzj10.cloudflarestream.com/265ac250e2c682dbe40ce0c0d598ecde/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-of2nb3jy5izqzj10.cloudflarestream.com%2F265ac250e2c682dbe40ce0c0d598ecde%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false',
  'https://customer-of2nb3jy5izqzj10.cloudflarestream.com/496c7dd8548c6457500369f2b3abb859/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-of2nb3jy5izqzj10.cloudflarestream.com%2F496c7dd8548c6457500369f2b3abb859%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false',
  'https://customer-of2nb3jy5izqzj10.cloudflarestream.com/04a1caa2007fe5b9244a181cbe3fb213/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-of2nb3jy5izqzj10.cloudflarestream.com%2F04a1caa2007fe5b9244a181cbe3fb213%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false',
]

const carouselConfig = {
  slideHeight: 600,
  slidesInRing: 21,
  slideSpacing: 1.5,
  radius: 1200,
  initialRotation: 180,
  autoRotate: true,
  rotationSpeed: 0.1,
  rotationDirection: 1,
  pauseOnHover: false,
  resumeDelay: 3000,
  pauseEaseDuration: 0.5,
  draggable: true,
  dragSensitivity: 0.5,
  invertDrag: true,
  entranceAnimation: 'fadeIn' as 'fadeIn' | 'fadeUp' | 'none',
  entranceDuration: 1.5,
  entranceStagger: 0.1,
  entranceDistance: 100,
}

export function CurvedSocialWall() {
  const carouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    const hadFrontendClass = document.body.classList.contains('bricks-is-frontend')
    document.body.classList.add('bricks-is-frontend')

    const ring = carousel.querySelector<HTMLElement>('.ls-curved-carousel__ring')
    const container = carousel.querySelector<HTMLElement>('.ls-curved-carousel__stage')

    if (!ring || !container) {
      if (!hadFrontendClass) document.body.classList.remove('bricks-is-frontend')
      return
    }

    const originalSlides = Array.from(
      carousel.querySelectorAll<HTMLElement>(
        '.ls-curved-carousel__slide:not([data-clone="true"])',
      ),
    )
    const originalSlideCount = originalSlides.length

    if (originalSlideCount < carouselConfig.slidesInRing) {
      for (let i = 0; i < carouselConfig.slidesInRing - originalSlideCount; i += 1) {
        const clone = originalSlides[i % originalSlideCount].cloneNode(true) as HTMLElement
        clone.dataset.clone = 'true'
        ring.appendChild(clone)
      }
    }

    const slides = Array.from(
      carousel.querySelectorAll<HTMLElement>('.ls-curved-carousel__slide'),
    )
    const slideCount = slides.length
    const anglePerSlide = 360 / carouselConfig.slidesInRing
    const arcLength =
      (anglePerSlide - carouselConfig.slideSpacing) *
      (Math.PI / 180) *
      carouselConfig.radius
    const slideWidth = arcLength

    console.log(`Original slides: ${originalSlideCount}, Total slides: ${slideCount}`)
    console.log(`Angle per slide: ${anglePerSlide}°, Calculated width: ${slideWidth}px`)

    container.style.width = `${slideWidth}px`
    container.style.height = `${carouselConfig.slideHeight}px`

    let dragger: HTMLDivElement | undefined
    if (carouselConfig.draggable) {
      dragger = document.createElement('div')
      dragger.className = 'ls-curved-carousel__dragger'
      dragger.style.position = 'absolute'
      dragger.style.width = '100%'
      dragger.style.height = '100%'
      dragger.style.top = '0'
      dragger.style.left = '0'
      dragger.style.zIndex = '10'
      dragger.style.cursor = 'grab'
      carousel.appendChild(dragger)
    }

    const targetRotationSpeed = carouselConfig.rotationSpeed
    let currentRotationSpeed = 0
    const rotationDirection = carouselConfig.rotationDirection
    let autoRotateTimeout: number | undefined
    let lastUpdateTime = Date.now()
    let updateRotationFunction: (() => void) | undefined
    let speedTween: gsap.core.Tween | undefined
    const speedController = { value: 0 }
    const timeline = gsap.timeline()

    timeline.set(ring, { rotationY: carouselConfig.initialRotation })

    slides.forEach((slide, index) => {
      slide.style.width = `${slideWidth}px`
      slide.style.height = `${carouselConfig.slideHeight}px`

      gsap.set(slide, {
        rotateY: index * -anglePerSlide,
        transformOrigin: `50% 50% ${carouselConfig.radius}px`,
        z: -carouselConfig.radius,
        backfaceVisibility: 'hidden',
      })
    })

    if (carouselConfig.entranceAnimation !== 'none') {
      const entranceAnimation =
        carouselConfig.entranceAnimation === 'fadeUp'
          ? {
              y: carouselConfig.entranceDistance,
              opacity: 0,
              duration: carouselConfig.entranceDuration,
              stagger: carouselConfig.entranceStagger,
              ease: 'power3.out',
            }
          : {
              opacity: 0,
              duration: carouselConfig.entranceDuration,
              stagger: carouselConfig.entranceStagger,
              ease: 'power2.out',
            }

      timeline.from(slides, entranceAnimation).add(() => {
        startAutoRotation()
      })
    } else {
      startAutoRotation()
    }

    let draggableInstances: Draggable[] = []
    const isDragging = () => Boolean(dragger && Draggable.get(dragger)?.isDragging)

    if (carouselConfig.draggable && dragger) {
      let xPos = 0

      gsap.set(dragger, { opacity: 0 })

      draggableInstances = Draggable.create(dragger, {
        type: 'x',
        onDragStart(event: PointerEvent | TouchEvent) {
          if (autoRotateTimeout) window.clearTimeout(autoRotateTimeout)
          stopAutoRotation()
          const point = 'touches' in event ? event.touches[0] : event
          xPos = Math.round(point.clientX)
          if (dragger) dragger.style.cursor = 'grabbing'
        },
        onDrag(event: PointerEvent | TouchEvent) {
          const point = 'touches' in event ? event.touches[0] : event
          const dragDistance = Math.round(point.clientX) - xPos
          const directionMultiplier = carouselConfig.invertDrag ? 1 : -1
          const rotationAmount =
            dragDistance * carouselConfig.dragSensitivity * directionMultiplier

          gsap.to(ring, {
            rotationY: `+=${rotationAmount}`,
            duration: 0,
            overwrite: true,
          })

          xPos = Math.round(point.clientX)
        },
        onDragEnd() {
          if (!dragger) return
          gsap.set(dragger, { x: 0, y: 0 })
          dragger.style.cursor = 'grab'
          resumeAutoRotation()
        },
      })
    }

    function updateRotation() {
      currentRotationSpeed = speedController.value
      if (currentRotationSpeed === 0 && !isDragging()) return

      const currentTime = Date.now()
      const deltaTime = currentTime - lastUpdateTime
      lastUpdateTime = currentTime

      if (!isDragging()) {
        const rotationAmount =
          (deltaTime / 16.67) * currentRotationSpeed * rotationDirection

        gsap.to(ring, {
          rotationY: `+=${rotationAmount}`,
          duration: 0,
          overwrite: true,
        })
      }
    }

    function startAutoRotation() {
      if (!carouselConfig.autoRotate || updateRotationFunction) return

      lastUpdateTime = Date.now()
      updateRotationFunction = updateRotation
      gsap.ticker.add(updateRotationFunction)

      if (speedTween) {
        speedTween.kill()
      }

      speedTween = gsap.to(speedController, {
        value: targetRotationSpeed,
        duration: carouselConfig.pauseEaseDuration,
        ease: 'power1.out',
      })
    }

    function stopAutoRotation() {
      if (speedTween) {
        speedTween.kill()
      }

      speedTween = gsap.to(speedController, {
        value: 0,
        duration: carouselConfig.pauseEaseDuration,
        ease: 'power1.in',
        onComplete: () => {
          if (updateRotationFunction && speedController.value === 0) {
            gsap.ticker.remove(updateRotationFunction)
            updateRotationFunction = undefined
          }
        },
      })
    }

    function resumeAutoRotation() {
      if (autoRotateTimeout) window.clearTimeout(autoRotateTimeout)

      autoRotateTimeout = window.setTimeout(() => {
        if (carouselConfig.autoRotate) {
          startAutoRotation()
        }
      }, carouselConfig.resumeDelay)
    }

    function handleMouseEnter() {
      if (isDragging()) return
      if (autoRotateTimeout) window.clearTimeout(autoRotateTimeout)
      stopAutoRotation()
    }

    function handleMouseLeave() {
      if (isDragging()) return
      resumeAutoRotation()
    }

    function handleTouchStart() {
      if (isDragging()) return
      if (autoRotateTimeout) window.clearTimeout(autoRotateTimeout)
      stopAutoRotation()
    }

    if (carouselConfig.pauseOnHover) {
      carousel.addEventListener('mouseenter', handleMouseEnter)
      carousel.addEventListener('mouseleave', handleMouseLeave)
      carousel.addEventListener('touchstart', handleTouchStart, { passive: true })
    }

    return () => {
      if (carouselConfig.pauseOnHover) {
        carousel.removeEventListener('mouseenter', handleMouseEnter)
        carousel.removeEventListener('mouseleave', handleMouseLeave)
        carousel.removeEventListener('touchstart', handleTouchStart)
      }
      if (autoRotateTimeout) window.clearTimeout(autoRotateTimeout)
      if (updateRotationFunction) gsap.ticker.remove(updateRotationFunction)
      if (speedTween) speedTween.kill()
      timeline.kill()
      gsap.killTweensOf([ring, ...slides])
      gsap.set(slides, { clearProps: 'opacity,y' })
      draggableInstances.forEach((instance) => instance.kill())
      carousel.querySelectorAll('[data-clone="true"]').forEach((clone) => clone.remove())
      dragger?.remove()
      if (!hadFrontendClass) document.body.classList.remove('bricks-is-frontend')
    }
  }, [])

  return (
    <div style={{ overflow: 'hidden' }}>
    <div ref={carouselRef} className="ls-curved-carousel fadeout">
      <div className="ls-curved-carousel__stage">
        <div className="ls-curved-carousel__ring">
          {mediaItems.map((src, index) => (
            <div key={src} className="ls-curved-carousel__slide">
              <iframe
                className="ls-curved-carousel__media"
                src={src}
                title={`Carousel video ${index + 1}`}
                loading="lazy"
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                allowFullScreen
              />
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  )
}

export default CurvedSocialWall
