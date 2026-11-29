# MorphoPaint•°
Quand la peinture se métamorphose en résonance.

MVP React + Vite, local, sans IA ni compte. Conception Pierre-Henri Garnier.

- Peinture procédurale par transport de pigments, humidité, diffusion, ancrage et granulation.
- 5 outils tactiles, 5 palettes, annulation et suspension du temps.
- Escales (16 maximum), pelure facultative et film en boucle.
- Export vidéo 864 × 1080 en temps réel (MP4 ou WebM selon navigateur), Mémo IndexedDB, PWA hors ligne après installation du cache.

```sh
npm install
npm run dev
npm test
npm run build
```

MVP : simulation CPU sur grille 180 × 225 interpolée, non simulation physique complète. Film par fondus progressifs et déplacement doux, pas encore de correspondances de formes comme le moteur Morpho original. Pas de musique dans cette première version. La performance et le rendu doivent être validés sur appareil réel. L'export nécessite un navigateur compatible MediaRecorder et de rester au premier plan. Les escales sont en mémoire jusqu'à mémorisation dans Mémo.
