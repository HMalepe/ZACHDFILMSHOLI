#!/usr/bin/env python3
"""The style catalog: writes styles.json (used by the skill and by gallery.html).

Each style has a number, a name, how it gets made, the businesses or topics it suits, and a prompt recipe.
  made = "engine:<skill>"  rendered in code by claude-animation-skills, no account needed
  made = "ai"              made from the prompt recipe in an AI video or image service (Veo, Kling, Runway, ...)
Numbers 1-12 match grid.jpg. Re-run after editing:  python3 catalog.py
"""
import json
from pathlib import Path

E = 'engine:'
# (name, made, suits, look) -- look is the visual recipe used in prompts
STYLES = [
    ('Stick figure', E + 'stick-figure', 'education, history, science, what-if, explainers', 'bright cartoon world, thick black outlines, stick people with big white round heads'),
    ('3D cartoon', E + 'zach-d-films', 'what-if, physics, safety, products under stress', 'glossy 3D cartoon characters, blue studio sky, slow-motion impact'),
    ('Graph (light)', E + 'graph', 'finance, growth, coaching, SaaS metrics', 'one thin black line drawing itself on white, big number counting up'),
    ('Graph (dark)', E + 'graph', 'finance, crypto, fitness results, stats', 'one thin white line drawing itself on black, big number counting up'),
    ('Map route', E + 'map-route', 'delivery, travel, real estate, local shops, logistics', 'clean white 3D city, coloured route drawing itself, red pin drop, ETA card'),
    ('Exploded view', E + 'breakdown', 'tech products, gadgets, engineering, e-commerce', 'device floating on dark studio backdrop, layers separating with thin labelled leader lines'),
    ('Kurzgesagt space', E + 'kurzgesagt', 'science, space, big-scale facts, education', 'flat vector space, navy-purple sky, flat planets with crescent shading, rounded label tags'),
    ('Low-poly PS1', E + 'low-poly', 'storytelling, nostalgia, gaming, emotional brands', 'PS1-era low-poly 3D, chunky pixels, wobbly vertices, warm flat light'),
    ('Minecraft voxel', E + 'minecraft', 'construction, building, gaming, kids, step-by-step', 'blocky voxel world, 16x16 pixel textures, blocks dropping in with a bounce'),
    ('Dan Koe line art', E + 'dan-koe', 'self-improvement, coaching, philosophy, personal brands', 'pure black, one white dot growing into a hairline branching tree'),
    ('Minimal line art', E + 'minimalistic-graphics', 'productivity, habits, wellness, calm brands', 'thin white outlines on black, a dot hopping up steps, orbit drawing around it'),
    ('Realistic', 'ai', 'real estate, food, travel, luxury, any real-world business', 'photoreal cinematic footage, natural colour, documentary feel'),
    ('Traditional (Hand-Drawn)', 'ai', 'storytelling, heritage brands, children', 'classic hand-drawn 2D animation, pencil-cleaned ink lines, painted backgrounds'),
    ('Cel Animation', 'ai', 'nostalgia, entertainment, kids', 'classic cel animation, inked outlines, flat painted cels over painted backgrounds'),
    ('2D Digital (Frame-by-Frame)', 'ai', 'music, fashion, creative studios', 'fluid frame-by-frame digital 2D animation, expressive drawn motion'),
    ('2D Vector / Rigged / Puppet', 'ai', 'SaaS, apps, explainers, startups', 'clean vector characters with rigged puppet motion, flat colours'),
    ('Cutout Animation', 'ai', 'quirky brands, comedy, education', 'cutout animation, flat jointed paper-like pieces moving in 2D'),
    ('Paper Cutout', 'ai', 'crafts, kids, eco brands, bakeries', 'layered paper cutout, visible paper texture and soft drop shadows'),
    ('3D CGI (Computer-Generated Imagery)', 'ai', 'products, tech, automotive', 'polished 3D CGI render, studio lighting, smooth camera move'),
    ('Photorealistic 3D', 'ai', 'architecture, luxury goods, automotive', 'photorealistic 3D render, physically based materials, cinematic depth of field'),
    ('Stylized 3D', 'ai', 'apps, games, consumer brands', 'stylised 3D, soft rounded shapes, saturated colours, Pixar-like lighting'),
    ('Claymation (Clay Animation)', 'ai', 'food, kids, cafés, playful brands', 'claymation, plasticine characters with thumbprint texture, stop-motion frame rate'),
    ('Stop Motion (Puppet / Object)', 'ai', 'handmade goods, toys, boutiques', 'stop-motion puppets and objects, tactile materials, slight frame jitter'),
    ('Brickfilm (LEGO Animation)', 'ai', 'kids, gaming, toy shops, fun explainers', 'toy-brick stop motion, plastic minifigure-style characters, studded bricks (no brand logos)'),
    ('Pixilation (Stop-Motion Live Actors)', 'ai', 'music, fashion, events, gyms', 'pixilation, real people moving in stop-motion jumps, sliding without walking'),
    ('Sand Animation', 'ai', 'wellness, spirituality, memorials, art', 'sand animation on a backlit glass table, images morphing in sand'),
    ('Pinscreen Animation', 'ai', 'art, experimental, galleries', 'pinscreen animation, images formed by thousands of pin shadows, soft monochrome'),
    ('Paint-on-Glass', 'ai', 'art, luxury, poetic brands', 'paint-on-glass animation, wet oil paint smearing frame to frame, backlit'),
    ('Oil-on-Glass', 'ai', 'galleries, wine, high-end restaurants', 'oil-on-glass animation, rich painted strokes, flowing transitions'),
    ('Flipbook Animation', 'ai', 'stationery, education, nostalgic brands', 'flipbook animation, pencil drawings on paper pages flipping'),
    ('Silhouette / Shadow Puppet', 'ai', 'storytelling, theatre, culture', 'silhouette shadow puppets against a glowing coloured backdrop'),
    ('Stick-Figure / Stick-Man', E + 'stick-figure', 'explainers, education, comedy', 'simple stick figures, thick outlines, bright flat backgrounds'),
    ('Whiteboard Animation', 'ai', 'consulting, training, B2B, education', 'whiteboard animation, a hand drawing black marker sketches on white'),
    ('Infographic Animation', 'ai', 'finance, data, reports, NGOs', 'animated infographic, icons, charts and numbers building on a clean grid'),
    ('Explainer Video Style', 'ai', 'SaaS, apps, services, startups', 'flat explainer style, friendly characters, icons popping in, brand colours'),
    ('Motion Graphics', 'ai', 'agencies, tech, events, ads', 'slick motion graphics, shapes and type animating in sync, bold colour blocks'),
    ('Kinetic Typography', 'ai', 'quotes, podcasts, announcements, coaching', 'kinetic typography, big bold words animating to the voiceover'),
    ('2.5D (Parallax / Layered 2D in 3D Space)', 'ai', 'travel, history, documentaries', '2.5D parallax, layered 2D artwork with depth as the camera drifts'),
    ('Cel-Shaded (Toon-Shaded 3D)', 'ai', 'games, anime fans, energetic brands', 'cel-shaded 3D, toon shading with hard shadow bands and ink outlines'),
    ('Rotoscoping', 'ai', 'music videos, fashion, sport', 'rotoscoped animation, traced live-action motion with drawn lines'),
    ('Anime', 'ai', 'youth brands, gaming, food, music', 'anime style, expressive eyes, dynamic speed lines, cel shading'),
    ('Chibi', 'ai', 'cute brands, cafés, kids, merch', 'chibi characters, big heads, tiny bodies, pastel kawaii colours'),
    ('Limited Animation', 'ai', 'comedy, retro TV, budget explainers', 'limited animation, few moving parts, held poses, mouth flaps'),
    ('Full Animation', 'ai', 'premium storytelling, film', 'full animation, every part moving smoothly, theatrical quality'),
    ('Rubber Hose (1920s/1930s Vintage)', 'ai', 'barbershops, vintage bars, retro brands', '1930s rubber-hose cartoon, black and white, bouncy noodle limbs, film grain'),
    ('UPA Style (Mid-Century Modern Flat)', 'ai', 'design studios, furniture, cocktail bars', 'mid-century modern flat animation, angular shapes, limited palette, textured fills'),
    ('CalArts / Bean-Mouth Style', 'ai', 'kids, comedy, social apps', 'modern TV cartoon, bean-shaped mouths, thin uniform lines, bright flats'),
    ('Thick-Line / Bold-Outline', 'ai', 'street food, sneakers, youth brands', 'thick bold outlines, punchy flat colours, sticker-like characters'),
    ('Lineless / Flat Vector', 'ai', 'tech, wellness, corporate', 'lineless flat vector, soft gradients, no outlines, modern corporate illustration'),
    ('Watercolor / Painterly', 'ai', 'wedding, florists, art, wellness', 'watercolour painterly animation, bleeding pigment, paper texture'),
    ('Sketch / Pencil-Test', 'ai', 'architecture, design, behind the scenes', 'pencil-test animation, rough graphite sketches with construction lines'),
    ('Chalkboard Animation', 'ai', 'schools, cafés, menus, tutoring', 'chalk drawings animating on a dark green chalkboard'),
    ('Charcoal Animation', 'ai', 'art, gritty storytelling, documentaries', 'charcoal animation, smudged black charcoal on paper, erased traces'),
    ('Collage / Mixed Media', 'ai', 'fashion, magazines, creative agencies', 'mixed-media collage, cut photos, paint, paper and type layered'),
    ('Live-Action + Animation Hybrid', 'ai', 'restaurants, retail, influencers', 'real footage with hand-drawn animated doodles and characters on top'),
    ('Machinima (Real-Time Game Engine)', 'ai', 'gaming, esports, tech', 'real-time game-engine cinematic, video-game characters and environments'),
    ('Motion Capture (MoCap)', 'ai', 'sport, fitness, dance', '3D character driven by realistic motion-capture movement'),
    ('Performance Capture', 'ai', 'film, drama, premium storytelling', 'realistic 3D character with captured facial performance'),
    ('Voxel Animation', E + 'minecraft', 'gaming, construction, kids', 'voxel world built from small cubes, isometric camera'),
    ('Pixel Art Animation', 'ai', 'gaming, tech, retro brands', 'pixel art animation, crisp low-res sprites, limited palette'),
    ('8-Bit / 16-Bit Retro', 'ai', 'gaming, arcades, nostalgic brands', '8-bit and 16-bit video-game look, chiptune vibe, scanlines'),
    ('Isometric Animation', 'ai', 'SaaS, logistics, cities, offices', 'isometric 3D illustration, tidy tiny world at 30-degree angles'),
    ('Low-Poly 3D', E + 'low-poly', 'gaming, outdoors, nostalgic stories', 'low-poly 3D, faceted shapes, flat shading'),
    ('Line Art / Minimalist', E + 'minimalistic-graphics', 'coaching, wellness, premium minimal brands', 'minimal single-weight line art on plain background'),
    ('Doodle Animation', 'ai', 'education, kids, casual brands', 'doodle animation, playful hand-drawn marker doodles appearing'),
    ('Scrapbook Animation', 'ai', 'weddings, family, travel, memories', 'scrapbook style, photos, tape, stickers and handwriting'),
    ('Origami / Paper-Folding', 'ai', 'stationery, Japanese restaurants, eco', 'origami animation, paper folding itself into shapes'),
    ('Fabric / Felt / Wool (Needle-Felt)', 'ai', 'baby, knitwear, cosy cafés', 'needle-felted wool characters, fuzzy fibres, warm light'),
    ('Yarn / Crochet Animation', 'ai', 'crafts, kids, handmade goods', 'crochet and yarn stop motion, stitched textures'),
    ('Woodblock / Linocut Print', 'ai', 'breweries, bookshops, artisan brands', 'woodblock linocut print animation, carved texture, two-colour ink'),
    ('Etching / Engraving', 'ai', 'banks, law firms, whisky, heritage', 'engraving style, fine cross-hatched lines like a banknote'),
    ('Zoetrope / Phenakistoscope (Optical Toy)', 'ai', 'museums, toy shops, experimental', 'spinning zoetrope disc, looping figures, Victorian optical toy'),
    ('Experimental / Abstract', 'ai', 'art, music, fashion', 'abstract experimental animation, shapes and colour fields evolving'),
    ('Visual Music / Synesthesia', 'ai', 'DJs, music venues, audio brands', 'visual music, abstract forms pulsing to sound'),
    ('VR / 360-Degree Animation', 'ai', 'real estate tours, tourism, events', '360-degree immersive scene, wide equirectangular feel'),
    ('AR (Augmented Reality) Animation', 'ai', 'retail, product try-on, apps', 'animated objects placed into a real phone-camera view'),
    ('AI-Assisted / Neural Style Transfer', 'ai', 'art, tech, trend content', 'neural style transfer, real footage repainted in a painterly style'),
    ('Glitch / Datamosh Animation', 'ai', 'music, tech, streetwear', 'glitch and datamosh, pixel smears, RGB split, broken frames'),
    ('ASCII / Text-Mode Animation', 'ai', 'developers, hacker culture, tech', 'ASCII art animation, images made of green text characters on black'),
    ('UI / Micro-Interaction Animation', 'ai', 'apps, SaaS, product launches', 'smooth app UI animations, buttons and cards transitioning'),
    ('Logo Sting / Bumper', 'ai', 'any business intro or outro', 'short logo reveal sting, shapes assembling into a mark'),
    ('Title Sequence Animation', 'ai', 'podcasts, series, events', 'cinematic title sequence, bold type and graphic reveals'),
    ('HUD / Sci-Fi Interface Animation', 'ai', 'tech, security, gaming, cars', 'sci-fi HUD interface, glowing lines, data readouts, targeting rings'),
    ('Architectural Visualization (ArchViz)', 'ai', 'real estate, architects, developers', 'architectural visualisation, photoreal interiors and exteriors, slow dolly'),
    ('Medical / Scientific 3D Visualization', 'ai', 'clinics, pharma, health, labs', 'medical 3D visualisation, cells and organs in clean scientific light'),
    ('Skeletal / Bone-Rigged Animation', 'ai', 'games, apps, mascots', 'rigged 2D or 3D mascot moving on a bone skeleton'),
    ('Morphing / Metamorphosis', 'ai', 'transformations, beauty, renovation, fitness', 'one shape continuously morphing into the next'),
    ('Strata-Cut (Sliced Clay)', 'ai', 'experimental, art', 'strata-cut, images revealed by slicing a block of layered clay'),
    ('Time-Lapse / Hyperlapse Animation', 'ai', 'construction, food prep, cities, renovations', 'time-lapse and hyperlapse, hours compressed into seconds'),
    ('Light Painting Animation', 'ai', 'events, photography, nightlife', 'light painting, glowing trails drawn in the dark'),
    ('Projection Mapping', 'ai', 'events, venues, launches', 'animation projected onto buildings and objects, matching their shape'),
    ('Anamorphic 3D Billboard', 'ai', 'launches, retail, big brands', 'anamorphic 3D billboard illusion, objects bursting out of a screen'),
    ('Stereoscopic 3D', 'ai', 'cinema, entertainment', 'stereoscopic 3D depth, objects popping toward the viewer'),
    ('Chroma-Key / Green-Screen Composite', 'ai', 'influencers, news, education', 'person composited over a new background from green screen'),
    ('Paper-Mache Stop Motion', 'ai', 'crafts, kids, festivals', 'papier-mache stop-motion puppets, newspaper texture'),
    ('Action-Figure / Toy Stop Motion', 'ai', 'toy shops, collectibles, comedy', 'action-figure stop motion on a tabletop set'),
    ('Food Stop Motion', 'ai', 'restaurants, cafés, bakeries, food delivery', 'food stop motion, ingredients moving themselves on a table, top-down'),
    ('Found-Object / Junk Stop Motion', 'ai', 'recycling, eco brands, hardware stores', 'stop motion with everyday found objects and scrap'),
    ('Bouncing-Ball / Sing-Along', 'ai', 'kids, music, karaoke', 'sing-along lyrics with a bouncing ball over the words'),
    ('Comic-Book / Motion Comic', 'ai', 'gaming, entertainment, storytelling', 'motion comic, comic panels with parallax and speech bubbles'),
    ('Manga / Webtoon Scroll Animation', 'ai', 'youth brands, apps, stories', 'vertical webtoon panels scrolling, manga inking'),
    ('Storybook / Pop-Up Book', 'ai', 'kids, bookshops, holidays', 'pop-up book pages opening with paper layers standing up'),
    ('Shadow-Box / Diorama', 'ai', 'museums, gifts, boutique hotels', 'shadow-box diorama, layered miniature scene lit from within'),
    ('Neon / Glow / Cyberpunk', 'ai', 'bars, nightlife, gaming, tech', 'neon glow cyberpunk, wet streets, magenta and cyan lights'),
    ('Vaporwave / Synthwave', 'ai', 'music, retro fashion, gaming', 'synthwave, sunset grid, chrome text, purple and pink haze'),
    ('Retro-Futurism', 'ai', 'cars, tech, design-led brands', 'retro-futurism, 1960s vision of the future, chrome and rounded shapes'),
    ('Steampunk', 'ai', 'watches, bars, craft goods', 'steampunk, brass gears, steam, Victorian machinery'),
    ('Noir / High-Contrast Black & White', 'ai', 'law, detective stories, whisky, luxury', 'film noir, hard black and white light, venetian-blind shadows'),
    ('Bauhaus / Geometric', 'ai', 'design studios, architecture, galleries', 'Bauhaus geometric animation, primary colours, circles, squares, triangles'),
    ('Surrealist / Psychedelic', 'ai', 'music, festivals, art', 'surreal psychedelic visuals, melting forms, saturated swirling colour'),
    ('Kawaii / Pastel', 'ai', 'dessert shops, beauty, cute merch', 'kawaii pastel style, smiling objects, soft pinks and mints'),
    ('Gothic / Tim Burton-Inspired', 'ai', 'Halloween, bookshops, alternative fashion', 'gothic whimsical style, spindly characters, stripes, moonlit blues'),
]


def main():
    here = Path(__file__).parent
    drawn = set(json.loads((here / 'mock' / 'drawn.json').read_text())) if (here / 'mock' / 'drawn.json').exists() else set()
    styles = []
    for n, (name, made, suits, look) in enumerate(STYLES, start=1):
        rendered = sorted(here.glob(f'{n:02d}-*.jpg')) if n <= 12 else []
        generated = here / 'thumbs' / f'{n:03d}.jpg'
        thumb = rendered[0].name if rendered else (f'thumbs/{generated.name}' if generated.exists() else None)
        styles.append({
            'n': n, 'name': name, 'made': made, 'suits': suits, 'look': look, 'thumb': thumb,
            'preview': None if not thumb else 'engine' if rendered or made != 'ai' and n in (32, 59, 63, 64) else 'drawn' if n in drawn else 'generated',
            'prompt': f'{look}. Vertical 9:16, about 4 seconds, one clear action, no text, no logos.' if made == 'ai' else None,
        })
    (here / 'styles.json').write_text(json.dumps(styles, indent=1, ensure_ascii=False) + '\n')
    print(f'wrote styles.json: {len(styles)} styles, {sum(s["made"] != "ai" for s in styles)} rendered by the engine')


if __name__ == '__main__':
    main()
