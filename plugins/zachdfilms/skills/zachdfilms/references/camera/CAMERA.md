# Camera language: quick reference (from the Camera Angles & Shots Playbook)

Source kit, kept unchanged in this folder: `Camera_Angles_and_Shots_Playbook.docx` (full guide), `camera_angles_shots_manifest.csv`
(126 shot and technique recipes: framing, angle, movement, best use, execution notes), `KIT_README.txt`.

## Four decisions behind every shot
**Size** (how much is visible) · **angle** (whose view, what it implies) · **movement** (still, follow, reveal, approach or withdraw)
· **composition and focus** (where the eye lands, what stays readable). Movement must carry information: a push-in adds emphasis,
a pull-out reveals context. Stay static while the viewer has to read.

## Sequences that suit explainers (kit section 7)
- **Hand-drawn page or whiteboard:** overhead master → macro pen-tip insert → overhead progression → close-up of the completed
  label → wider reveal. (Used in the brain explainer: push in on the cortex, brainstem and cerebellum, then the synapse; pull out wide for the network.)
- **Presenter:** wide establishing → medium → close-up for emphasis → diagram insert → back to medium.
- **Whiteboard lesson (live):** front-on wide → 3/4 presenter → board detail insert → over-the-shoulder writing → clean board master.
- **Object or product:** hero → 3/4 detail → macro feature insert → slow orbit or slider → wide context.
- **Software:** screen master → OTS context → screen capture → crop on the key UI → presenter summary.
- **Before and after:** locked matched wide → matched insert → split screen → final hero.

## Checklist
Define the takeaway first · shot size makes the action readable · the angle reveals the action instead of hiding it · move only on
purpose · check the tool and hand are visible · keep continuity (direction, positions, light, focal length) · leave clean space
for captions and labels (vertical video especially) · keep handles before and after each action.

## In this toolkit
- **Digital camera in code:** cut the AI clips locked-off, then move a virtual camera over the finished frame (`CAM` keys:
  time, zoom, focus x, focus y, eased). Labels ride inside the camera; captions and watermark stay on top. See
  `production/projects/brain-pilot/edit/compose.py`. Keep zoom at or under 1.45× on 1080p sources, and check every label
  is still in frame at full zoom.
- **AI video prompts:** use concrete, observable instructions, never just "cinematic". Lead with the camera constraint:
  "The whole board stays in view the entire time: the camera does not zoom, pan or move at all." Vivix pushed in 1.6×
  when that sentence came last.
- Strong prompt pattern (kit): "Begin in a locked overhead medium-wide shot of the notebook. Slowly push in toward the
  marker tip as the hand completes the final label. Keep the paper edges square to frame and focus on the writing."

## All 126 recipes


### Shot sizes & coverage
| ID | Shot / technique | Angle / position | Movement | Best use |
|---|---|---|---|---|
| CAM-001 | Extreme wide shot (EWS) | Eye-level or elevated | Locked-off or slow drift | Establish scale, place, context |
| CAM-002 | Very wide shot (VWS) | Eye-level | Static or slow push-in | Establish a person within a location |
| CAM-003 | Wide shot (WS) | Eye-level | Static, pan or tracking | Show action and spatial relationships |
| CAM-004 | Full shot (FS) | Eye-level | Static or gentle tracking | Show posture, gesture and body language |
| CAM-005 | Medium full shot / cowboy shot | Eye-level | Static or subtle push | Present a person with expressive gestures |
| CAM-006 | Medium shot (MS) | Eye-level | Static or slow push-in | Dialogue, explanation and demonstrations |
| CAM-007 | Medium close-up (MCU) | Eye-level | Static or slow push-in | Personal explanation and reaction |
| CAM-008 | Close-up (CU) | Eye-level or subject-relative | Static or subtle push | Emotion, detail and emphasis |
| CAM-009 | Big close-up (BCU) | Eye-level | Static | Intense reaction or intimate emphasis |
| CAM-010 | Extreme close-up (ECU) | Macro / subject-relative | Locked or micro slider | Reveal texture or precise detail |
| CAM-011 | Insert shot | Usually top-down or 3/4 | Static or short move | Show a document, tool, label or key detail |
| CAM-012 | Cutaway | Any motivated angle | Static or short move | Cover edits and add context |
| CAM-013 | Two-shot | Eye-level | Static or gentle lateral move | Show interaction or comparison |
| CAM-014 | Three-shot | Eye-level | Static or gentle pan | Group interaction or panel discussion |
| CAM-015 | Over-the-shoulder (OTS) | Eye-level behind foreground subject | Static or subtle push | Conversation, teaching or looking at a screen |
| CAM-016 | Dirty single | Eye-level | Static | Add depth while keeping focus on one speaker |
| CAM-017 | Clean single | Eye-level | Static or slow push | Clear direct-to-camera explanation |
| CAM-018 | Profile shot | 90-degree profile | Static or tracking | Show concentration, drawing or listening |
| CAM-019 | Three-quarter portrait | Eye-level | Static or gentle push | Flattering, dimensional interview or presenter view |
| CAM-020 | Back shot | Eye-level or elevated | Follow or static | Show what the subject sees or does |

### Camera angles
| ID | Shot / technique | Angle / position | Movement | Best use |
|---|---|---|---|---|
| CAM-021 | Eye-level angle | Eye height | Locked or minimal movement | Trustworthy, conversational explanations |
| CAM-022 | Low angle | Below eye line | Static or slow push | Authority, scale, confidence |
| CAM-023 | High angle | Above eye line | Static or slow tilt | Show layout, vulnerability or overview |
| CAM-024 | Bird's-eye / overhead | 90-degree top-down | Locked or overhead slide | Flat lays, diagrams, desk demonstrations |
| CAM-025 | Worm's-eye angle | Near floor level | Static or tilt up | Dramatic scale or playful perspective |
| CAM-026 | Dutch angle | Roll axis tilted | Static or controlled roll | Unease, instability or disorientation |
| CAM-027 | Canted close-up | Small roll angle | Static | Stylised emphasis or tension |
| CAM-028 | Ground-level angle | Near ground | Low tracking or static | Footsteps, object movement, scale |
| CAM-029 | Table-level angle | Level with desk | Slider or locked | Hands, stationery and tabletop action |
| CAM-030 | Desk-height 3/4 angle | 30-50 degrees down | Static or short push | Writing, drawing and object demonstrations |
| CAM-031 | Shoulder-level angle | Slightly behind or beside | Static or follow | Presenter working at a board or desk |
| CAM-032 | Hip-level angle | Neutral or slight up angle | Tracking | Walking demonstrations and movement |
| CAM-033 | Knee-level angle | Slight upward view | Low tracking | Movement, steps and environment detail |
| CAM-034 | Side-on angle | Lateral profile | Static or lateral track | Show drawing strokes or movement across a surface |
| CAM-035 | Front-on / symmetrical | Straight-on | Locked | Direct address, diagrams and formal demonstrations |
| CAM-036 | Three-quarter angle | 30-45 degrees off front | Static or arc | Depth and dimensionality |
| CAM-037 | Rear three-quarter angle | 30-45 degrees behind | Follow or static | Show subject and what they are looking at |
| CAM-038 | Overhead diagonal | 45-70 degrees down | Static or slide | Desk work with dimensionality |
| CAM-039 | Tilted-up angle | Upward tilt | Tilt up | Reveal height, board or standing presenter |
| CAM-040 | Tilted-down angle | Downward tilt | Tilt down | Reveal page, tool or tabletop |

### Camera movement
| ID | Shot / technique | Angle / position | Movement | Best use |
|---|---|---|---|---|
| CAM-041 | Static / locked-off | Tripod, no movement | Tripod, no movement | Clarity, authority and instructional legibility |
| CAM-042 | Slow push-in | Camera moves forward | Camera moves forward | Gradually increase emphasis |
| CAM-043 | Slow pull-out | Camera moves backward | Camera moves backward | Reveal context or emotional distance |
| CAM-044 | Dolly in | Physical camera moves toward subject | Physical camera moves toward subject | Immersive approach and emphasis |
| CAM-045 | Dolly out | Physical camera moves away | Physical camera moves away | Reveal environment or relationship |
| CAM-046 | Truck left | Camera translates horizontally left | Camera translates horizontally left | Reveal adjacent information or parallax |
| CAM-047 | Truck right | Camera translates horizontally right | Camera translates horizontally right | Follow action or reveal space |
| CAM-048 | Pan left | Tripod head rotation | Tripod head rotation | Follow subject or scan a board |
| CAM-049 | Pan right | Tripod head rotation | Tripod head rotation | Follow subject or scan a board |
| CAM-050 | Tilt up | Tripod head tilt | Tripod head tilt | Reveal height or move from detail to face |
| CAM-051 | Tilt down | Tripod head tilt | Tripod head tilt | Move from face to hands/page |
| CAM-052 | Pedestal up | Physical vertical movement | Physical vertical movement | Reveal a subject or lift perspective |
| CAM-053 | Pedestal down | Physical vertical movement | Physical vertical movement | Descend to desk or object level |
| CAM-054 | Arc left | Curved lateral path | Curved lateral path | Add dimensionality or reveal profile |
| CAM-055 | Arc right | Curved lateral path | Curved lateral path | Reveal another side of a subject/object |
| CAM-056 | Orbit / 180-degree move | Circular path | Circular path | Show object or presenter in 3D |
| CAM-057 | Tracking follow | Forward/backward or lateral | Forward/backward or lateral | Follow a presenter walking or demonstrating |
| CAM-058 | Lead / walk-back shot | Facing subject | Facing subject | Presenter moves toward camera |
| CAM-059 | Reveal from behind foreground | Lateral reveal | Lateral reveal | Introduce a subject, page or board |
| CAM-060 | Whip pan | Rapid horizontal rotation | Rapid horizontal rotation | Energetic transition between related subjects |
| CAM-061 | Handheld controlled | Operator-held | Operator-held | Human immediacy and documentary texture |
| CAM-062 | Gimbal glide | Smooth multi-axis movement | Smooth multi-axis movement | Polished walk-through or presenter follow |
| CAM-063 | Slider move | Track/slider | Track/slider | Product, page or object reveal |
| CAM-064 | Rack focus | Focus pull | Focus pull | Transfer attention from foreground to background |
| CAM-065 | Zoom in | Optical zoom | Optical zoom | Emphasise detail without moving camera |
| CAM-066 | Zoom out | Optical zoom | Optical zoom | Reveal more of the scene |

### Composition & focus
| ID | Shot / technique | Angle / position | Movement | Best use |
|---|---|---|---|---|
| CAM-067 | Rule-of-thirds composition | Eye-level or motivated angle | Static | Balanced, natural framing |
| CAM-068 | Centered composition | Front-on | Static | Authority, symmetry and direct explanation |
| CAM-069 | Symmetrical composition | Front-on | Locked or slow push | Order, precision and formal tone |
| CAM-070 | Negative-space composition | Any | Static | Room for titles, labels and motion graphics |
| CAM-071 | Leading-lines composition | Any | Static or tracking | Guide attention through a complex frame |
| CAM-072 | Frame-within-a-frame | Any | Static | Layering and visual focus |
| CAM-073 | Foreground-background layering | Three-quarter | Slow push or static | Depth and dimensionality |
| CAM-074 | Deep focus | Any | Static | Diagrams, group action and contextual information |
| CAM-075 | Shallow depth of field | Any | Static or gentle move | Isolate a person or object |
| CAM-076 | Rack focus foreground to background | Any | Focus pull | Reveal or connect two story elements |
| CAM-077 | Rack focus background to foreground | Any | Focus pull | Bring attention to a page or tool |
| CAM-078 | Overhead flat lay | 90-degree overhead | Locked or slow slide | Organised educational layouts |
| CAM-079 | Diagonal composition | Three-quarter | Static or tracking | Energy and movement |
| CAM-080 | S-curve composition | Any | Static | Organic visual flow |
| CAM-081 | Silhouette composition | Backlit or low-key | Static | Simple graphic storytelling |
| CAM-082 | Negative silhouette / rim-lit | Three-quarter or profile | Static | Dimensional portrait or product reveal |
| CAM-083 | Dutch composition with negative space | Canted | Static | Stylised tension with title space |
| CAM-084 | Layered desk composition | Desk-height 3/4 | Static or slider | Rich tabletop explainer visuals |
| CAM-085 | Graphic match composition | Any | Locked or matched movement | Connect live action to diagram |
| CAM-086 | Split-screen composition | Front-on or overhead | Static | Before/after, comparison and parallel process |

### POV & explainer-specific shots
| ID | Shot / technique | Angle / position | Movement | Best use |
|---|---|---|---|---|
| CAM-087 | First-person POV | Subjective eye height | Natural head movement or locked | Immersive demonstration |
| CAM-088 | Hands-only POV | Overhead or 3/4 desk angle | Locked or subtle follow | Drawing, assembling, writing and demonstrations |
| CAM-089 | Over-the-page POV | Overhead | Locked or slight drift | Reading notes, diagrams and annotations |
| CAM-090 | Presenter-to-camera | Eye-level, clean single | Static or slow push | Core narration and key explanations |
| CAM-091 | Presenter at whiteboard | Wide, 3/4 angle | Pan or short track | Teaching with diagrams |
| CAM-092 | Side-profile drawing shot | Side-on/table-level | Static or short slider | Show physical act of drawing |
| CAM-093 | Behind-the-artist shot | Rear 3/4 | Slow push or static | Make viewer feel present at the desk |
| CAM-094 | Macro pen-tip shot | Macro, surface-level | Micro slider or locked | Tactile detail and satisfying writing texture |
| CAM-095 | Macro paper-texture shot | Macro, grazing angle | Locked | Material detail and transition inserts |
| CAM-096 | Top-down process shot | Bird's-eye | Locked or overhead time-lapse | Step-by-step process |
| CAM-097 | Time-lapse overhead | Bird's-eye | Locked | Show a diagram or illustration being completed |
| CAM-098 | Stop-motion tabletop shot | Overhead or 3/4 | Locked | Build a visual explanation from physical objects |
| CAM-099 | Object hero shot | Low or 3/4 | Slow orbit or push | Introduce a tool, product or model |
| CAM-100 | Exploded-view reveal | Front-on or 3/4 | Virtual dolly or locked | Explain how something is assembled |
| CAM-101 | Cross-section view | Orthographic or 3/4 | Static or slow push | Anatomy, machinery and systems |
| CAM-102 | Isometric view | Isometric / orthographic | Static or virtual pan | Systems, rooms, processes and diagrams |
| CAM-103 | POV screen interaction | Over-shoulder or direct screen capture | Locked or cursor-led | Software walkthroughs |
| CAM-104 | Monitor over-shoulder | Behind subject, 3/4 | Static | Show a person working on software |
| CAM-105 | Whiteboard wide master | Front-on or 3/4 | Locked | Establish a teaching space |
| CAM-106 | Whiteboard detail insert | Straight-on or slight angle | Static or slide | Read a key word, diagram or formula |
| CAM-107 | Page-to-face tilt reveal | Desk to eye level | Tilt up | Connect written idea to explanation |
| CAM-108 | Face-to-hands tilt reveal | Eye level to desk | Tilt down | Move from explanation to demonstration |
| CAM-109 | Drawing-to-animation match cut | Matched composition | Matched cut or push | Blend practical drawing with motion graphics |
| CAM-110 | Live-action-to-diagram transition | Front-on or 3/4 | Match move or dissolve | Explain an abstract concept |
| CAM-111 | Scale comparison shot | Eye-level or overhead | Static or slow push | Communicate relative size |
| CAM-112 | Before-and-after locked shot | Identical angle and lens | Locked; edit between states | Show transformation or progress |
| CAM-113 | Reveal through rack focus | Three-quarter | Rack focus | Create a controlled reveal |
| CAM-114 | Walk-and-talk tracking shot | Eye-level, medium | Gimbal follow | Conversational movement between locations |
| CAM-115 | Establishing-to-detail sequence | Wide to insert | Cut sequence or push | Orient viewer then teach specifics |
| CAM-116 | Reaction close-up | Eye-level CU | Static | Humanise a point or show comprehension |

### Advanced & cinematic techniques
| ID | Shot / technique | Angle / position | Movement | Best use |
|---|---|---|---|---|
| CAM-117 | Long-lens compression shot | Eye-level or 3/4 | Static | Separate presenter from busy environment |
| CAM-118 | Wide-angle environmental shot | Eye-level or low | Static or slow move | Show immersive context |
| CAM-119 | Macro depth-stack shot | Macro | Locked | Show small objects or fine material detail |
| CAM-120 | Anamorphic-style widescreen shot | Eye-level or low | Slow dolly or static | Stylised cinematic storytelling |
| CAM-121 | Vertigo / dolly-zoom effect | Eye-level | Dolly and zoom in opposite directions | Disorientation or dramatic realisation |
| CAM-122 | Whip-zoom accent | Any | Fast zoom | Comedic or energetic emphasis |
| CAM-123 | Focus breathing reveal | Any | Controlled focus pull | Natural lens transition between details |
| CAM-124 | Parallax reveal | Three-quarter | Slider or dolly | Depth and layered information |
| CAM-125 | Miniature / tilt-shift look | Elevated | Static or slow move | Stylised overview of a process |
| CAM-126 | Locked-off graphic plate | Front-on or overhead | Locked | Motion-graphics compositing |
