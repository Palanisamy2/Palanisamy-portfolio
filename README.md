# Palanisamy M — Interactive 3D Developer Portfolio

Built with **Next.js 14**, **TypeScript**, **Three.js (`@react-three/fiber` & `@react-three/drei`)**, **GSAP**, and **Tailwind CSS**.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser and scroll through the 6 interactive 3D scenes:
   - **Home:** Back-view establishing shot at the desk with warm glowing study lamp and steaming coffee.
   - **About:** Camera orbits to front-side and your character turns around (only section showing your face).
   - **Skills:** Back pose; camera zooms into the laptop screen displaying your technical stack.
   - **Education:** Back pose; book lifts off the desk and opens to show your B.Tech & HSC credentials.
   - **Projects:** Back pose; interactive clickable tabs on the 3D laptop screen for AB Mobiles ERP, Comez, and SportsWander.
   - **Contact:** Back pose; character raises mobile phone to ear alongside your contact details.

## Upgrading to Your Realistic AI 3D Avatar (`.glb`)

1. Generate your `.glb` avatar for free at **trellis2.app** or **avaturn.me** using `MWP00373.JPG`.
2. Auto-rig it at **mixamo.com** and save as `public/models/palanisamy.glb`.
3. In `src/components/DeskScene.tsx`, load it with `useGLTF("/models/palanisamy.glb")` and replace the stylized avatar mesh inside `<group ref={characterGroup}>` with `<primitive object={scene} />`.
