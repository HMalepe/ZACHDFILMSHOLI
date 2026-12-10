# Sound design: quick reference (from the Explainer Sound Design Kit)

> **Lesson (brain explainer, v2 → v3):** synthesised noise does not pass for real foley. The code marker drag, sleeve
> rustle, whooshes and swipes read to the viewer as "plastic swishing", and short noise bursts (taps, ticks, cap clicks,
> desk thud) read as "clapping". **Default to tonal cues only** (sine pops, chimes, pulses, a low-passed heartbeat) plus
> the piano bed. Use `marker_foley`, rustles, whooshes and clicks only with real recorded samples, and audition the
> background on its own (mix minus voice) before delivering. Check: `noise-like frames` should be about 0%.

Source kit, kept unchanged in this folder: `Explainer_Sound_Design_Kit.docx` (full guide), `sound_effect_manifest_120.csv`
(125 rows: ID, category, filename, search keywords, best use, notes), `KIT_README.txt`. The kit has **no audio**; it is a plan.
Our answer is `tools/sfx_lib.py`: the sounds made in code, free, no licence records needed.

## The rules (non-negotiable for this channel)
1. **Sync to the hand.** Writing foley starts and stops with the visible stroke. Never lay a writing loop under unrelated
   movement. Use `tools/ink_track.py` on the cut, then `sfx_lib.marker_foley(activity, fps)`.
2. **Real actions get foley, abstract motion gets designed sound.** A drawn circle sounds like a marker; a node appearing
   gets a quiet pop.
3. **Narration first.** Foley and music sit under the voice; soften the foley's high end while the voice speaks; duck music
   about 7 dB under speech.
4. **Sound with intention.** Not every animation needs a sound. Save chimes, impacts and risers for moments that matter
   (four lobes, a finished diagram, the audio logo).
5. **Layer lightly, edit tails.** One marker texture plus at most one accent. Clean fades, no long reverbs, no clicks.
6. **Room tone** under everything at about −50 dB so silence never sounds dead.
7. **Book-ends.** Marker cap off before the first stroke; cap on plus marker set down before the end card; then the audio logo
   (`low_impact_soft` + `success_tone_soft`).
8. **Licence records** for any recorded or downloaded sound: source URL, creator, licence, date, in the project manifest.
   Code sounds need none.

## Music direction (kit table) and what we have in code
| Explainer style | Direction | In code |
|---|---|---|
| Medical education | minimal ambient piano | `minimal_piano_loop()` |
| Scientific explanation | atmospheric electronic | `ambient_science_bed()` |
| Hand-drawn explainer | warm acoustic guitar | record or license |
| Children's education | playful marimba | record or license |
| Historical documentary | restrained orchestral | record or license |
| Business | minimal corporate ambient | `ambient_science_bed()` (stand-in) |
| Emotional story | soft piano and strings | `minimal_piano_loop()` (stand-in) |
| Technology | subtle futuristic synth | `ambient_science_bed()` (stand-in) |

## Synced foley example (kit section 8)
0:00 cap off (click) → 0:01 first stroke (dry drag from first contact) → 0:03 outline (continuous strokes following the hand)
→ 0:06 label appears (writing timed to the letters) → 0:08 highlight (short swipe + subtle accent) → 0:10 complete (gentle chime,
only if earned).

## Workflow
```bash
python3 tools/ink_track.py cut.mp4 audio/ink.json --skip <zoom ranges>     # when is ink actually going down
# cue sheet: word times from align.py -> put(make('<name>'), t, gain_db)  (see production/projects/brain-pilot/edit/mix2.py)
python tools/sfx_lib.py preview/                                            # audition every code sound
```
Worked example: the brain explainer mix (`production/projects/brain-pilot/edit/mix2.py`): breath on "breathing",
heartbeat on "heart beating", electronic pulse on "electrical signal", bubbles on "chemical messengers", node pops when the
network lights, rising chimes on the four lobes, cap and desk foley at the end.

## Kit manifest → code library
| ID | Kit filename | In code now (`tools/sfx_lib.py`) | Best use |
|---|---|---|---|
| SFX-001 | marker_paper_short_stroke | `whiteboard_marker_continuous` (stand-in) | Short labels, quick lines |
| SFX-002 | marker_paper_long_stroke | `whiteboard_marker_continuous` (stand-in) | Long outlines and underlines |
| SFX-003 | marker_paper_circle | record or license | Circles, callouts, loops |
| SFX-004 | marker_paper_scribble | record or license | Quick sketching and filled shapes |
| SFX-005 | marker_paper_thick_tip | record or license | Bold outlines and headings |
| SFX-006 | fine_liner_writing | record or license | Small annotations and detail |
| SFX-007 | ballpoint_writing | record or license | Handwritten notes |
| SFX-008 | pencil_writing | record or license | Draft notes and sketch labels |
| SFX-009 | pencil_sketch_fast | record or license | Rapid rough drawings |
| SFX-010 | pencil_sketch_slow | record or license | Careful outlines |
| SFX-011 | pencil_shading | record or license | Shaded areas and gradients |
| SFX-012 | pencil_crosshatch | record or license | Textured illustration fills |
| SFX-013 | pencil_eraser_rub | record or license | Correcting a sketch |
| SFX-014 | whiteboard_marker_start | `whiteboard_marker_start` | Opening whiteboard stroke |
| SFX-015 | whiteboard_marker_continuous | `whiteboard_marker_continuous` | Whiteboard diagrams and labels |
| SFX-016 | whiteboard_marker_squeak | `whiteboard_marker_squeak` | Occasional marker squeak |
| SFX-017 | whiteboard_circle | `whiteboard_marker_continuous` (stand-in) | Whiteboard callouts |
| SFX-018 | whiteboard_underline | `whiteboard_underline` | Emphasis under a key term |
| SFX-019 | whiteboard_erase | record or license | Clearing a diagram |
| SFX-020 | chalk_writing | record or license | Classroom or vintage explainer look |
| SFX-021 | chalk_drawing | record or license | Sketches on blackboard |
| SFX-022 | highlighter_swipe | `highlighter_swipe` | Highlighting key phrases |
| SFX-023 | felt_tip_marker | `whiteboard_marker_continuous` (stand-in) | Colouring diagrams |
| SFX-024 | marker_cap_off | `marker_cap_off` | Before writing begins |
| SFX-025 | marker_cap_on | `marker_cap_on` | End of drawing action |
| SFX-026 | pen_click | record or license | Thinking beat or writing start |
| SFX-027 | ruler_line | record or license | Straight diagrams and measurement lines |
| SFX-028 | compass_circle | record or license | Geometry and technical diagrams |
| SFX-029 | brush_ink_stroke | record or license | Illustrative or artistic explainer |
| SFX-030 | paint_marker_fill | record or license | Large filled shapes |
| SFX-031 | finger_trace_paper | `paper_rustle_light` (stand-in) | Pointing out a diagram feature |
| SFX-032 | paper_rustle_light | `paper_rustle_light` | Small page movements |
| SFX-033 | paper_rustle_heavy | `paper_rustle_light` (stand-in) | Handling several pages |
| SFX-034 | single_page_turn | record or license | Page transition |
| SFX-035 | notebook_page_flip | record or license | Notebook scene changes |
| SFX-036 | paper_slide_desk | record or license | Moving a sheet into frame |
| SFX-037 | paper_place_desk | record or license | Starting a new drawing |
| SFX-038 | paper_lift | record or license | Removing or revealing a sheet |
| SFX-039 | paper_unfold | record or license | Revealing a note or diagram |
| SFX-040 | paper_fold | record or license | Folding a page or note |
| SFX-041 | paper_crumple_light | record or license | Discarding a rough sketch |
| SFX-042 | paper_crumple_full | record or license | Throwaway/restart moment |
| SFX-043 | sticky_note_peel | record or license | Adding a sticky note |
| SFX-044 | sticky_note_place | record or license | Callout or reminder |
| SFX-045 | notebook_open | record or license | Beginning a lesson |
| SFX-046 | notebook_close | record or license | Ending a section |
| SFX-047 | pen_tap_paper | `finger_tap_page` (stand-in) | Pause or thinking beat |
| SFX-048 | pencil_drop_desk | `marker_place_desk` (stand-in) | Setting down a pencil |
| SFX-049 | marker_place_desk | `marker_place_desk` | Putting marker down |
| SFX-050 | ruler_slide | record or license | Measuring or aligning |
| SFX-051 | scissors_paper_snip | record or license | Cutout or craft visual |
| SFX-052 | tape_peel | record or license | Attaching a label or paper |
| SFX-053 | tape_press | record or license | Securing a note |
| SFX-054 | desk_finger_tap | `finger_tap_page` (stand-in) | Quiet pause or beat |
| SFX-055 | paper_stack_align | record or license | Organising pages |
| SFX-056 | clipboard_clip | record or license | Starting a worksheet |
| SFX-057 | soft_whoosh_short | `soft_whoosh_short` | Small reveals and movement |
| SFX-058 | whoosh_medium | `whoosh_medium` | Scene or camera transition |
| SFX-059 | whoosh_rise | `whoosh_rise` | Build-up to a reveal |
| SFX-060 | whoosh_fall | `soft_whoosh_short` (stand-in) | Moving into next scene |
| SFX-061 | marker_circle_accent | `whiteboard_marker_continuous` (stand-in) | Circle callout |
| SFX-062 | line_draw_reveal | `whiteboard_marker_continuous` (stand-in) | Animated line drawing |
| SFX-063 | soft_pop | `soft_pop` | Icon or label appearance |
| SFX-064 | tiny_click | `tiny_click` | Small UI or diagram detail |
| SFX-065 | gentle_chime | `gentle_chime` | Completed diagram or key takeaway |
| SFX-066 | highlight_sparkle | `highlight_sparkle` | Important visual emphasis |
| SFX-067 | page_flip_transition | record or license | Moving to next page |
| SFX-068 | erase_swipe | record or license | Erasing an illustration |
| SFX-069 | draw_complete | `draw_complete` | End of diagram build |
| SFX-070 | zoom_whoosh | `zoom_whoosh` | Zoom into detail |
| SFX-071 | focus_ping | `focus_ping` | Calling attention to a detail |
| SFX-072 | low_impact_soft | `low_impact_soft` | Major section title or reveal |
| SFX-073 | transition_sweep | `whoosh_medium` (stand-in) | Between major scenes |
| SFX-074 | riser_short | `riser_short` | Build toward an important point |
| SFX-075 | reverse_swell | `reverse_swell` | Pre-reveal moment |
| SFX-076 | diagram_node_pop | `diagram_node_pop` | Nodes appearing in a flowchart |
| SFX-077 | arrow_swipe | `arrow_swipe` | Arrow or pointer animation |
| SFX-078 | underline_accent | `whiteboard_underline` (stand-in) | Emphasised word |
| SFX-079 | soft_tick | `soft_tick` | Step-by-step points |
| SFX-080 | section_transition | `whoosh_medium` (stand-in) | Chapter change |
| SFX-081 | heartbeat_soft | `heartbeat_soft` | Anatomy or cardiovascular explanation |
| SFX-082 | heart_monitor_beep | `heart_monitor_beep` | Clinical monitor visual |
| SFX-083 | breath_inhale | `breath_inhale` | Respiratory explanation |
| SFX-084 | breath_exhale | `breath_exhale` | Breathing cycle visual |
| SFX-085 | blood_flow_abstract | record or license | Abstract circulation visual |
| SFX-086 | water_pour | record or license | Hydration or liquid explanation |
| SFX-087 | water_bubble | `water_bubble` | Fluid or chemistry visual |
| SFX-088 | liquid_drop | `liquid_drop` | Droplet or molecule callout |
| SFX-089 | lab_glass_clink | record or license | Lab scene |
| SFX-090 | microscope_adjust | record or license | Microscopy visual |
| SFX-091 | electrical_hum_soft | `electrical_hum_soft` | Technology or lab background |
| SFX-092 | electronic_pulse | `electronic_pulse` | Data or signal animation |
| SFX-093 | computer_key_tap | record or license | Digital information scene |
| SFX-094 | mechanical_click | record or license | Machine or device callout |
| SFX-095 | clock_tick_soft | `clock_tick_soft` | Time or process explanation |
| SFX-096 | magnify_ping | `magnify_ping` | Zoom into a detail |
| SFX-097 | atom_shimmer | `atom_shimmer` | Molecule or atom visual |
| SFX-098 | data_beep_pair | `data_beep_pair` | Data point or measurement |
| SFX-099 | notification_soft | record or license | Message or alert illustration |
| SFX-100 | success_tone_soft | `success_tone_soft` | Completed process |
| SFX-101 | wind_soft | record or license | Outdoor or atmospheric scene |
| SFX-102 | fire_crackle_soft | record or license | Heat or historical scene |
| SFX-103 | footsteps_light | record or license | Character enters or moves |
| SFX-104 | door_open_soft | record or license | Entering a new scene |
| SFX-105 | fabric_rustle | `sleeve_rustle` (stand-in) | Human character movement |
| SFX-106 | natural_room_tone | `natural_room_tone` | Continuity under narration |
| SFX-107 | gentle_breathing | `breath_inhale` (stand-in) | Close human presence |
| SFX-108 | finger_snap_soft | record or license | Emphasis or transition |
| SFX-109 | finger_tap_page | `finger_tap_page` | Pointing to a page |
| SFX-110 | chair_shift | record or license | Person adjusts position |
| SFX-111 | sleeve_rustle | `sleeve_rustle` | Arm moves while drawing |
| SFX-112 | hand_brush_paper | `paper_rustle_light` (stand-in) | Hand moves across page |
| SFX-113 | soft_throat_clear | record or license | Natural human moment |
| SFX-114 | mouth_click_subtle | record or license | Close-mic voice texture |
| SFX-115 | desk_surface_touch | `marker_place_desk` (stand-in) | Hand rests on desk |
| SFX-116 | warm_acoustic_loop | record or license | Hand-drawn educational explainer |
| SFX-117 | minimal_piano_loop | `minimal_piano_loop` | Medical or reflective education |
| SFX-118 | ambient_science_bed | `ambient_science_bed` | Science and technology |
| SFX-119 | documentary_orchestral_bed | record or license | Historical or serious topic |
| SFX-120 | playful_marimba_loop | record or license | Children's education |
| SFX-121 | corporate_minimal_bed | record or license | Business education |
| SFX-122 | futuristic_synth_bed | record or license | Digital technology explainer |
| SFX-123 | soft_piano_strings | record or license | Human stories and reflective endings |
| SFX-124 | quiet_studio_ambience | `natural_room_tone` (stand-in) | Consistent indoor scene bed |
| SFX-125 | soft_outdoor_ambience | record or license | Outdoor illustration scene |
"A good explainer is not louder. It is more precisely heard." (the kit)
