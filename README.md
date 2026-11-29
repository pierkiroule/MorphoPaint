# MorphoPaint•° v0.8
Quand la peinture se métamorphose en résonance.

Stop-motion organique, dessin du changement et squiggle vivant. React + Vite, sans compte ni IA, local. Conception Pierre-Henri Garnier.

- Quatre invitations facultatives, une interface universelle.
- 20 images clés, dessin encre/lavis/pastel, gomme, import, duplication, insertion, réorganisation, pelure et annulation.
- Moteur WebGL issu de Morpho : correspondances automatiques de points, lignes homologues, MLS, flux, ancrages, couleur OKLab, déformations multiscales.
- Lecture linéaire, aperçu flottant des gestes, export 864 × 1080 MP4/WebM selon navigateur, Mémo IndexedDB, PWA.

npm install / npm run dev / npm test / npm run build.

Limites : correspondances automatiques heuristiques, pas d’optical flow dense ni de compréhension sémantique des images. Le rendu dépend des images et des guides. Repli explicite sur fondu en absence de WebGL. Les ancrages agissent comme contraintes locales, pas une garantie de conservation exacte du pixel. Les dessins restent en mémoire avant mémorisation. Les anciennes créations v0.1 restent téléchargeables mais non éditables. Aucun usage clinique validé ni interprétation automatique des productions. Tests sur appareils réels nécessaires.

UX : cibles tactiles de 44–52 px, choix progressifs, palette compacte, timeline centrée sur l’image active, commandes essentielles proches du pouce, options en panneau modal. Le mode guidé reste facultatif. Aucun test utilisateur formel réalisé.

V0.4: Magie/Atelier, timeline départ/arrivée et insertion, double pelure, capture d'instant, matières procédurales, objets texte/pictogrammes éditables, tracés animés, bulles FX, variantes déterministes, audio local par enveloppes de bandes, export avec piste audio selon encodeur. Les objets dupliqués avec identifiant commun interpolent position et taille; les autres se fondent. Pas de génération sémantique ni simulation physique complète. La piste audio est tronquée à la durée du film. Stockage IndexedDB non chiffré par l'application. Tests sur appareils réels nécessaires.

Trousse 3–6 outils, 4 préréglages, positions stables, verrouillage local, commandes contextuelles, grandes commandes, préférence mouvement réduit, focus visible et dessin au clavier. Le guidage graphique reste dépendant du geste; audit WCAG et tests utilisateurs non réalisés.

V0.6: menu image clé, duplication, insertion avant/après, déplacement, suppression avec confirmation, verrouillage, historique chronologique borné à 18 actions, annuler/refaire, lasso libre ou rectangle accessible au clavier, presse-papiers local inter-images, couper/effacer/dupliquer, transformation flottante et propagation à l'image suivante. Le lasso sélectionne le raster de base (dessin/import), pas les calques vivants; les transformations sont appliquées à la validation. Le verrouillage évite les gestes accidentels, pas un contrôle d'accès. Tests graphiques sur appareil nécessaires.

0.7 — six intentions, trousses contextuelles, accès à tous les outils sans modifier la trousse en mode avancé, toile unique dépliable, relais par duplication en squiggle, deux états initiaux pour le changement. Les créations existantes restent compatibles; changer d'intention ne réinitialise pas les images. Le moteur de rendu et le format des images clés restent inchangés.

0.8 — composition raster: dessin transparent indépendant, jusqu'à cinq images ou photos par étape, ordre, opacité, visibilité, taille, orientation et position. Le morphing actuel utilise le composite raster calculé. Les anciennes créations restent lisibles; à la première opération de calque, leur raster est conservé comme image existante. Le lasso coupe/efface les pixels des calques visibles, et le presse-papiers colle dans le dessin. Sauvegarde version 5, historique et duplication des calques. La caméra utilise le sélecteur système, selon appareil. Les couches vivantes existantes restent distinctes. Pas encore de morphing spécialisé par calque.

Optimisation : historique du dessin sans copie redondante du composite; les images sont partagées en lecture et copiées lors d'une opération pixel destructive (copy-on-write). Les changements continus de curseur sont regroupés. Les anciennes images aplaties restent des calques raster uniques, non décomposables automatiquement.

1.0 beta: toolbar with per-slot replacement and settings, canvas-first layout, local transmodal registry (contours, wash, particles, sonification, audio imprint/ribbons), microphone analyser with explicit activation and no recording, preference-weighted variants. Conversions generate editable raster ingredients or WAV. This is procedural feature mapping, not semantic AI; live microphone is not recorded or exported. Hardware and UI validation remain required.

Canvas measured with ResizeObserver, project menu, common sound-driven displacement field for all rendered ingredients, playback while painting, and explicit local preference reset. On small landscape screens the timeline and toolbar occupy a side column to keep the canvas usable. The image-to-image core is still the existing WebGL composite renderer, not independent semantic morphing per material.

Flow beta.3: freehand paths, local mesh warp, pins, selection and deletion, strength/radius/speed, keyboard drawing, keyframe blending and export. Up to 24 flows per frame. Flow is a reversible oscillating warp (not optical flow or material advection); loop mode uses a pulsating tangent field. Existing guided morphing remains separate. Touch and performance must be tested on device.

## Morphoo•° — Le pinceau vivant !
Beta.5 opens directly on the canvas. Three persistent tools: Paint, Flow, Morph. Paint settings group eraser, lasso, import, living brush and pigments; Flow retains freehand vector brushes and freeze masks; Morph groups local effects, transmodal conversions and film variations. Existing storage and project format are retained. No microphone UI. Existing CPU flow mesh and GPU morphing renderer retained, no claim of new GPU flow implementation.

Beta.6: Flow uses a cached dense tangent field, GPU backward integration with two phase crossfade, soft freeze masks, interpolation of keyframe fields. Existing Canvas2D mesh fallback retained. Onion ghosts are paper-transparent, color coded, cached by frame revision, drawn after motion in editor only, visible during drawing, independently toggleable. No claim of Motionleap parity; optical flow/occlusion reconstruction not implemented.

## Morphoo Essential — beta.8
Three gestures: Paint (water, ink, pastel, eraser, import and contextual lasso), Flow (directional motion, freeze, erase, speed/intensity/width), Morph (direct film preview with automatic hybrid gesture/raster rendering). Secondary effect creation, symbols, text, transmodal tools, independent living brush and microphone are not exposed. Existing rendering/storage modules remain for old projects. Layers, onion skin, optional music, capture, surprise, export retained.

Beta.9: four directly selectable living materials, custom color picker and inline size/opacity. Automatic pigment-local current field combines with manual Flow and freeze masks in editor and film. The GPU path uses the existing cyclic advection shader. Legacy Canvas2D fallback retains manual flows only; intrinsic GPU motion requires WebGL. Static raster source retained for erasure, history and replay.

## Beta.10 — Looper pictural
Default entry is a continuous temporal score. Paint while paused or playing, seek, overdub, select and retime gestures, edit lifespan, loop 15–120 seconds, contemplate and export. Render is deterministic from cyclic gesture age; cached brush rasters bloom, drift and dissolve, with shared Flow. No frame thumbnails. Previous editor remains accessible from the project menu and previous IndexedDB entries are retained. Flow/freeze currently apply across the whole loop, not as timed fluid events. Native MediaRecorder export is real-time. New engine is procedural compositing, not physical pigment-fluid simulation.

Beta.11 — continuous living canvas. Real-time gesture journal, no cyclic birth scheduling, no tracks or keyframes. Pause freezes the simulation clock; paint remains available at the live edge. Historical playback is read-only until return to live. Pigments drift, spread and gradually retain faint traces. Excerpt export reconstructs the journal rather than continuously storing video blobs. Flow/freeze are cumulative from their recorded time. Legacy loop and frame editors remain available. CPU compositing is procedural, not a Navier–Stokes solver.
