# CurvedSocialWall

Portable React + GSAP curved panoramic video carousel.

## Files to Copy

Copy this whole folder into your other React project:

```txt
CurvedSocialWall/
  CurvedSocialWall.tsx
  curved-social-wall.css
  index.ts
  README.md
```

## Install Dependency

```sh
npm install gsap
```

## Use in React

```tsx
import { CurvedSocialWall } from './CurvedSocialWall'

export default function Page() {
  return <CurvedSocialWall />
}
```

The component imports its own CSS and adds the required `bricks-is-frontend`
body class while mounted, so the host app does not need extra setup.

## Tune the Carousel

Edit `carouselConfig` in `CurvedSocialWall.tsx`.

- `slideHeight`: card height in pixels.
- `slidesInRing`: total number of physical slots around the 360 degree ring.
- `slideSpacing`: angular gap between cards. Higher means larger gaps.
- `radius`: carousel depth. Higher is wider/flatter, lower is tighter/more curved.
- `initialRotation`: starting Y rotation.
- `rotationSpeed`: auto-rotation speed.
- `rotationDirection`: use `1` or `-1`.
- `dragSensitivity`: how reactive dragging feels.
- `invertDrag`: flip drag direction.

Edit `curved-social-wall.css` for viewport/camera styling.

- `--viewport-height`: desktop vertical space.
- `--viewport-height-m`: mobile vertical space.
- `--perspective`: desktop 3D perspective.
- `--perspective-m`: mobile 3D perspective.
- `--block-offset`: desktop vertical offset.
- `--block-offset-m`: mobile vertical offset.

## Replace Videos

Replace the iframe URLs inside `mediaItems` in `CurvedSocialWall.tsx`.

The current setup has 13 unique Cloudflare Stream videos and `slidesInRing: 21`.
That means the component repeats some videos internally to keep the panoramic
ring visually continuous.
