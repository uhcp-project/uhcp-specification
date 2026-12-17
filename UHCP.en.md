# Universal Human Communication Protocol (UHCP)

**Draft 0.3 · English specification of Communication JSON**

*Digitalizing the full spectrum of human communication.*

UHCP describes what one participant communicates to another and the expressive signals that accompany the message. The spoken or written core text is the primary reference. A message may also consist entirely of a gesture, a sound, or another nonlinguistic signal. **Communication JSON** is the sole normative exchange format.

## 1. Scope

Sections 2 through 7 define the meaning and rules for messages using format version `0.3`. Section 8 illustrates them with fictional messages. The schema in Section 9 specifies the structure that can be validated automatically. The privacy and application guidance in Section 10 is informative. This document is a technical draft. Formal standardization, interoperability certification, and legal clearance are outside the scope of this publication.

## 2. Principles

- **The exchanged message defines the protocol boundary.** The sender determines which channels and portions to transmit. The content of Communication JSON represents only the contribution actually conveyed and its accompanying signals from the ten dimensions. The requirements in Section 4.4 apply within that scope. A transmitted smile, sigh, or averted gaze may be unintentional.
- **Signals and statements have a source.** “I'm doing great!” reports what the person said. A smile detected at the same time describes a visible expression. How the person feels remains open in both cases.
- **Direct disclosures are private by default.** Conveyed words and expressive signals may indirectly suggest the sender's intention, the recipient's interpretation, and either participant's feelings. Each participant decides whether to state these explicitly. Section 4.5 governs such disclosures. Perception, inference, response selection, and storage are outside the protocol's scope.
- **All ten dimensions are available in both directions.** People, sensor applications, avatars, and language models can use the same format. Its semantics are independent of any model, platform, or rendering method.
- **Signals may overlap or conflict.** An affirmative statement, audible hesitation, and averted gaze can all occur at the same point. Differing observations from multiple sources may also appear together.
- **Missing information and uncertainty remain explicit.** Omit unknown values. Report a known capture gap in a listed channel if it prevents recording a required signal under Section 4.4. An explicitly observed absence has its own value, reference, and provenance.

## 3. The ten dimensions of communication

| Dimension | Key | Information it can convey |
|---|---|---|
| 1. Verbal communication | `verbal` | Wording, language, word choice, sentence structure, questions, instructions, arguments, and claims. A label for the rhetorical form communicated with the contribution may supplement the wording. |
| 2. Paraverbal communication | `paraverbal` | Voice and delivery, such as fundamental frequency, loudness, timbre, articulation, intonation, emphasis, rhythm, pace, breathing, or audible laughter. |
| 3. Nonverbal communication | `nonverbal` | Facial expressions, eye contact and gaze direction, gestures, head movement, posture, physical reactions, and touch. |
| 4. Spatial communication | `spatial` | Distance, position, orientation, and movement relative to a person or a named point of reference. |
| 5. Temporal communication | `temporal` | Pauses in speech and conversation, durations, response delays, interruptions, and changes of speaker. |
| 6. Outward appearance | `appearance` | Visible clothing, hairstyles, accessories, and symbols. A badge can be described. Actual membership requires a separate statement. |
| 7. Relationship communication | `relational` | Forms of address, explicitly stated relationships, and signs of acknowledgment or distancing. “She introduced me as a colleague” can be attributed to the person who said it. |
| 8. Psychological expression | `psychological` | Psychological content actually expressed in the contribution, such as needs, attitudes, and expectations. “I need a break” appears in the wording and may also be described as an explicitly expressed need. Section 4.5 governs voluntary disclosures of one's own intentions or feelings. |
| 9. Contextual communication | `contextual` | Communicated location, setting, background sounds, roles, situational constraints, or reported prior events. Accounts of prior events retain their source. |
| 10. Technical communication | `technical` | Medium, signal and transmission quality, distortion, outages, or known capture gaps. An obstructed camera can explain a missing observation. |

The core text is stored in `communication.verbal.text`. Additional information from any of the ten dimensions is stored in `communication.annotations`. The core vocabulary places pauses under `temporal`. An audible intake of breath during a pause may have its own paraverbal annotation.

## 4. Message structure

A message is a UTF-8 encoded JSON object with exactly three fields, `version`, `metadata`, and `communication`. Object keys are unique within each object. All strings consist of Unicode scalar values. Omit optional fields when their values are unavailable. This draft disallows `null`, empty annotation lists, and empty strings. Preserve the content and whitespace of the core text. [JSON format, RFC 8259](https://www.rfc-editor.org/rfc/rfc8259)

### 4.1 Required and optional fields

| Requirement | When it applies | Fields |
|---|---|---|
| **Always required** | Every message | `version`, `metadata` with `message_id`, `sender.id`, `receiver.id`, and `communication_channels`, plus content under `communication`. |
| **Conditionally required** | The message has core text. | `communication.verbal.text` and `communication.verbal.origin`. These fields already provide the full content of a plain text message. |
| **Conditionally required** | The message has no core text. | `communication.annotations` with at least one independent signal (`standalone: true`), such as a nod. |
| **Conditionally required** | The message lists audio, video, or haptics as a channel. | The channel's detectable required signals under Section 4.4. At least one annotation must explicitly identify the channel. A known capture gap can meet this minimum. |
| **Conditionally required** | The message includes a signal annotation. | `dimension`, `signal`, exactly one reference, and `origin`. Every signal except `pause` also requires `value`. Speech rate additionally requires `baseline`, and a pause marked `measured` requires `duration_ms`. |
| **Conditionally required** | The core text or an annotation has an `origin` object. | `kind`, `source.type`, and `source.id`. |
| **Conditionally required** | The message replaces an earlier message. | `metadata.replaces` points to the replaced message. |
| **Optional** | The sender wants to communicate additional information. | Examples include display names, a language tag, a timestamp, supplemental context, and a numerical confidence estimate (`confidence`). |

The actual wording “I'm sad” appears in the core text as a personal statement. An audible tremor or a visible smile belongs to its respective channel if it was observed there. A voluntary disclosure of one's feelings is sent as a contribution of its own under Section 4.5.

### 4.2 Version and metadata

| Field | Type and requirement | Meaning |
|---|---|---|
| `version` | Required string, `"0.3"` | UHCP exchange format version. |
| `metadata.message_id` | Required nonempty string | Identifier for an immutable message, unique within the conversation. Retransmitting the same message preserves its ID. |
| `metadata.sender`, `metadata.receiver` | Required objects, each with `id` and optional `name`, both nonempty strings | Sender and intended recipient. A conversation-scoped ID is sufficient. The display name may be a pseudonym. |
| `metadata.conversation_id` | Optional nonempty string | Shared scope for related messages. If omitted, the exchange context defines that scope. |
| `metadata.reply_to` | Optional message ID | Identifies the message being replied to within the same conversation. |
| `metadata.replaces` | Required for a replacement message, message ID | Identifies the message it replaces, from the same sender in the same conversation. The complete replacement has its own ID and text references. |
| `metadata.timestamp` | Optional string | Message creation date and time with a UTC designator or numeric UTC offset, such as `2026-12-02T10:15:00Z`. [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339) |
| `metadata.language` | Optional string | Predominant language as a language tag, such as `en` or `en-US`. [Language tags, RFC 5646](https://www.rfc-editor.org/rfc/rfc5646) |
| `metadata.communication_channels` | Required nonempty list of distinct values from `text`, `audio`, `video`, and `haptic` | The channels whose expressive signals the message represents or for which it reports a known capture gap. Core text transcribed from an audio recording does not by itself add a separate channel. A transcript deliberately transmitted as text alone uses `["text"]`. |

### 4.3 Core text, annotations, and provenance

When linguistic content is present, `communication.verbal` contains `text` and `origin`. These fields are sufficient for a plain text message. A message with no core text omits the entire `verbal` object. Section 5 defines the reference rules for messages without core text.

Each annotation includes `dimension`, `signal`, exactly one text or message reference, and `origin`. The signal type determines which additional fields are allowed. Most signals put their content in `value`. All fields within one annotation refer to the same signal from the same source.

| Field in `origin` | Type | Meaning |
|---|---|---|
| `kind` | Required, one of the four values below | How the information was obtained. |
| `source.type`, `source.id` | Required category and nonempty identifier | Category of the reporting or generating source (`person`, `sensor`, `model`, or `software`) and its conversation-scoped unique identifier. The source and the message sender may differ. |
| `confidence` | Optional number from 0 to 1 inclusive | The source's stated confidence in the specific observation or assignment. A statistical probability requires information about calibration. If this field is absent, confidence is unquantified. |
| `uncertainty_abs` | Optional number ≥ 0 | Estimated absolute measurement uncertainty in the same unit as the measured value, for numerical measurements only. The unit for a measured pause duration is milliseconds. |
| `note` | Optional nonempty string | Description of the method, reference conditions, or a known limitation, such as a partially obstructed view. |

| `kind` | Criterion | Example |
|---|---|---|
| `measured` | A source quantifies a captured physical or technical property. | A fundamental frequency of 180 Hz derived from the audio signal. |
| `observed` | A person or process reports a perceivable feature or classifies a signal. The observation may be mistaken. | A model detects a smile in a camera image. Speech recognition reports the words it detected. |
| `declared` | An identified source explicitly communicated a statement or label. | The speaker says “I'm doing great!” or explicitly labels their own contribution as ironic. |
| `generated` | A source generates wording, an expressive signal, or a target value for playback. | An avatar receives a directive to nod. Whether it performed the movement remains open. |

A transcript may use `observed` with a recognition model as its source. When a verbatim quotation is transmitted as a separate item, it may also use `declared` with the originator of the quoted statement as its source. In synthesized speech, the wording may be `generated` and a later pitch measurement `measured`. Transmitting two findings with different provenance types, sources, or confidence values requires separate entries.

A claim remains attributed to its originator. This includes false or deliberately misleading statements. The `declared` provenance identifies an explicit statement. Its truth and any intention to deceive remain open.

Audible laughter, a drawn-out vowel, and raised eyebrows can be described individually. Irony, sarcasm, and humor may label the rhetorical form when the originator explicitly communicated the label in that contribution. Explanations of one's own intended meaning follow Section 4.5. Guesses about concealed feelings, deception, or intent are outside the expressive data allowed in the exchange, including when a low `confidence` value is attached.

### 4.4 Requirements by channel

These requirements apply within the portion of a channel being transmitted. The sender must represent the signals listed below when they are present, can be captured with sufficient reliability, and can be expressed using the vocabulary. In a generated message, `generated` identifies the transmitted instruction for output. Whether it was actually rendered is a separate finding. The requirements cover expressive features the recipient could perceive through that channel. A single message can use several channels at once.

| Channel | Required content |
|---|---|
| `text` | The transmitted wording, including punctuation, emoji, line breaks, and all other characters present. An additional annotation is required when the transmitted formatting carries expressive meaning. For example, typographical emphasis absent from the core text can be represented by a `verbal.description` annotation with a text reference. |
| `audio` | Intelligible spoken words as core text. Include capturable vocal delivery, emphasis, speech rate, and phrasing through audible pauses, as well as accompanying sounds such as laughter or sighs. Depending on the finding, use `tone`, `pitch_hz`, `emphasis`, `speech_rate`, `pause`, or a concrete description. Wordless laughter may constitute an entire message. |
| `video` | Capturable facial expressions, gaze direction, gestures, posture, and movements of the participants within the frame. Include conveyed spatial or visible contextual features when they describe the contribution, such as a person pointing at an object or visibly moving away from the other participant. |
| `haptic` | The nature and progression of a capturable touch or other tactile stimulus. A brief touch on the shoulder can be expressed as a standalone `nonverbal.description`. Details about location, strength, or duration may be included only if the captured data support them. |

A detectable signal can be recorded with a suitable value or using `description`. A continuous posture or consistent manner of speaking may share one reference. When changes are detected, the same text can carry overlapping or adjacent annotations. Frame-by-frame reporting and full physical reconstruction are outside the scope of these requirements.

Each annotation of an acoustic, visual, or haptic finding includes its `channel` from `metadata.communication_channels`. The dimensions are `paraverbal`, `temporal`, and `contextual` for `audio`, `nonverbal`, `spatial`, `appearance`, and `contextual` for `video`, and `nonverbal` for `haptic`. For these findings, `origin.kind` is `measured`, `observed`, or `generated`. A statement such as “I'm whispering” is part of the wording. An annotation of the captured vocal delivery is a separate acoustic finding.

If a known technical problem prevents the capture of a required signal in audio, video, or haptics, a `technical.channel_issue` annotation identifies the affected `channel` and, where possible, the affected position in the text. An obscured face can be reported as `occluded`. Omit the missing signal value. Each listed audio, video, or haptic channel must have at least one associated finding or a known capture gap. For a plain text message without additional formatting, the core text is sufficient content.

### 4.5 Indirect signals and voluntary disclosure

Word choice, emphasis, gestures, and other conveyed signals may indirectly communicate the sender's intention and feelings. The sender may use those cues deliberately to influence how their contribution is understood. If the recipient's reaction is conveyed, a follow-up question, hesitation, or frown may provide indirect clues about their interpretation or feelings. Communication JSON represents the signals actually conveyed. Those signals alone leave the underlying intention, interpretation, or feelings open. Inferences from them must not be entered as inner states in any field.

Direct disclosure of one's intention, interpretation, or feelings is private by default. If the participant explicitly chooses to share it, they must send a separate Communication JSON message. The original sender may explain what they meant or wanted to achieve, or how they felt. The original recipient may send a new message explaining how they understood the contribution or what they felt in response. If a participant wants to disclose more than one of these kinds of information, intention, interpretation, and feelings each go in their own message.

The disclosure itself must be stated explicitly and carried only in `communication.verbal.text` of that message. Each disclosure message has its own `metadata.message_id` and may use `metadata.reply_to` to reference the relevant message in the same conversation. Any expressive signals actually conveyed with the new message may be included under the usual rules. The disclosure must also not be sent as an annotation to the original contribution or in a provenance note or extension field.

When recording a contribution that has already been spoken or written, preserve its full actual wording, including any personal statements already expressed in it. That wording does not create an additional disclosure message or establish a private state. The separate-message rule applies to disclosures deliberately sent as contributions of their own.

## 5. Text references and timing

### 5.1 Counting units and boundaries

Positions count **Unicode scalar values** from zero in the logical order of the decoded `verbal.text` value. Resolve JSON escape sequences before counting. A valid surrogate pair expressed using JSON escapes represents one scalar value. Isolated surrogates are invalid. Preserve the text as given, including normalization form, leading and trailing whitespace, and line endings. Count spaces, punctuation, and combining marks. A CR followed by an LF counts as two. Byte offsets, UTF-16 code units, and visually perceived characters can yield different boundaries. [Unicode glossary](https://www.unicode.org/glossary/#unicode_scalar_value)

The JSON string `"A\uD83D\uDE42e\u0301"` yields four scalar values. `[1, 2)` selects the emoji 🙂, and `[2, 4)` selects `e` with a combining acute accent. The precomposed form `"A🙂é"` contains three scalar values and has its own positions.

| Annotation reference | Meaning | Validity for text length N |
|---|---|---|
| `"span": [s, e]` | The portion of text from position s up to, but excluding, e. | Integers satisfying `0 ≤ s < e ≤ N`. A span contains at least one scalar value. |
| `"anchor": p` | A boundary between characters. An anchored event consumes zero characters. | Integer satisfying `0 ≤ p ≤ N`. Zero is before the first character, and N is after the last. |
| `"global": true` | A property of the whole message, such as the recording environment. | Allowed with or without core text. A global context can describe the message without asserting continuous observation. |
| `"standalone": true` | An independent nonlinguistic contribution, such as a nod. | Allowed only when there is no core text. Each such message has at least one standalone annotation and may also contain global annotations. |

An annotation has exactly one of these four references. The prose notation `[s, e)` denotes the same interval as the JSON array `[s, e]`. Multiple annotations may use identical, nested, or partially overlapping spans, or share an anchor. List order leaves priority and playback order unspecified. Two signals at the same anchor have the same text position, with their temporal order left open.

Each reference applies only to the core text of its own message revision. After a transcript correction, translation, or normalization, determine positions against the resulting text. A transmitted correction uses `metadata.replaces` and includes the complete replacement content. All annotations in the correction refer to that content.

### 5.2 Speech rate and pauses

`paraverbal.speech_rate` represents relative speech rate for a span or the entire message with core text. Its `value` is a positive factor. The required `baseline` field states the reference rate and what it means, such as “4 spoken syllables per second, excluding pauses”. With the same baseline, `1.0` means the reference rate and `1.2` means 20 percent faster. A measured value may describe a recording. A generated value may set a playback rate. When the speech rate is omitted, the factor is unspecified.

`temporal.pause` places an event at an anchor or represents standalone silence. Its optional `duration_ms` is an integer ≥ 0. Omitting the duration still communicates the presence of a pause. The value `0` explicitly indicates a duration of zero milliseconds. The pause leaves the indices of the core text unchanged.

Text references apply at any playback speed. A rate ratio alone leaves syllable boundaries and absolute timestamps unspecified. Reconstructing the original timing is outside the format's requirements. Capture systems may use internal timestamps to align audio, video, and transcripts. The creation timestamp in the metadata serves a separate purpose.

## 6. Core vocabulary and data types

Section 4.4 defines which signals to represent for each channel. The rules below apply to each signal included in the message. The notation `dimension.signal` refers to the two JSON fields with those names. Free text can use the language of the message. Fixed keys are case-sensitive. Every signal except `pause` requires `value`.

| Dimension and signal | Value or additional field | Semantics |
|---|---|---|
| `verbal.claim` | String, `declared` only | A claim explicitly made by its source, with truth left open. |
| `verbal.rhetorical_style` | `irony`, `sarcasm`, or `humor`, `declared` only | A rhetorical-form label explicitly communicated by the originator in the same contribution. |
| `paraverbal.tone` | `whispered`, `breathy`, or `pressed` | Whispered, breathy, or pressed vocal delivery. |
| `paraverbal.pitch_hz` | Number > 0, in hertz | Fundamental frequency of the voice. A fundamental frequency value applies to voiced segments. |
| `paraverbal.emphasis` | Number in [0, 1] | Relative strength of emphasis on the source's scale, from none to its strongest level. |
| `paraverbal.speech_rate` | Number > 0 plus a `baseline` string | Relative speech rate as defined in Section 5.2. |
| `nonverbal.facial_expression` | `smile`, `frown`, or `raised_eyebrows` | A smile, a frown, or raised eyebrows. |
| `nonverbal.gesture` | `nod`, `head_shake`, or `wave` | A nod, a shake of the head, or a wave. |
| `nonverbal.eye_contact` | Boolean | Reported eye contact between sender and recipient. With `observed`, `false` reports that the source explicitly observed an absence of eye contact at the specified reference. |
| `spatial.distance_m` | Number ≥ 0, in meters | Distance between sender and recipient. A named measurement reference may appear in `origin.note`. |
| `temporal.pause` | Optional `duration_ms`, omits `value` | A pause at an anchor or standalone silence. A measurement requires a numerical value. |
| `temporal.duration_ms` | Integer ≥ 0, in milliseconds | Duration of the referenced segment or event, or of the whole contribution with `global`. |
| `appearance.clothing` | String | Description of clothing, such as “blue jacket”. |
| `relational.form_of_address` | String | The form of address used, such as “Dr. Meyer”. |
| `relational.relationship_statement` | String, `declared` only | An explicitly stated relationship, such as “We're colleagues”. |
| `contextual.setting` | String | The observed, described, or intended setting. |
| `technical.channel_issue` | `clipping`, `dropout`, `occluded`, or `unavailable` | Clipping, a dropout, an obstructed capture area, or a known channel outage. |
| Any dimension with `description` | String | Another concrete statement or describable expressive signal, such as “audible inhale” or “turns head to the left”. The same provenance and semantics rules apply. |

The provenance type `measured` requires a numerical measurement. For `pause`, `duration_ms` provides that value. A numerical target created for playback uses `generated`. Free-text annotations also follow the rules for intentions, interpretations, and feelings in Section 4.5. The choice of dimension has no bearing on the evidentiary weight of a statement.

## 7. Versioning and extensions

The `version` field identifies the specification used to build and validate a message. The value for this format is `"0.3"`. Changes to index counting, units, value semantics, or allowed fields require a distinct version identifier.

An additional signal within an existing dimension may have a qualified name, such as `x-org.example.head_angle_deg`. After `x-`, it has at least two dot-separated components made from lowercase letters, digits, and underscores, each beginning with a lowercase letter. The publisher chooses a distinguishable namespace and documents the value, unit, permitted provenance, and references. The `value` is a nonempty string, a number, or a Boolean. More complex forms require a future version of the format.

Extensions provide optional information. The core of a message must retain the same meaning for a recipient unfamiliar with the extension. Core fields, text positions, and provenance retain their defined semantics when used with extension signals. This allows the vocabulary to evolve within a single exchange syntax.

## 8. Example messages

### 8.1 Text message with the required fields

Kim writes “I'm sad.” The plain text contains the entire message. The provenance indicates that Kim wrote it.

This JSON example is licensed under the [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/).

```json
{
  "version": "0.3",
  "metadata": {
    "message_id": "m-00",
    "sender": { "id": "p-7" },
    "receiver": { "id": "a-2" },
    "communication_channels": ["text"]
  },
  "communication": {
    "verbal": {
      "text": "I'm sad.",
      "origin": {
        "kind": "declared",
        "source": { "type": "person", "id": "p-7" }
      }
    }
  }
}
```

### 8.2 Spoken message with audio and video

The exact core text is **“Hi, how are you? I'm doing great!”**. The surrounding quotation marks are for illustration. The core text contains 33 scalar values.

| Reference | Text or position |
|---|---|
| `[0, 14)` | `Hi, how are yo`, the first 14 characters, through the “o” in “you”. |
| `[0, 16)` | `Hi, how are you?`, the full question including the question mark. |
| `anchor = 16` | Immediately after the question mark and before the space at index 16. |
| `[17, 33)` | `I'm doing great!`, the second utterance including the exclamation mark. |
| `[27, 32)` | `great`, the five emphasized letters. |
| `[0, 33)` | The entire core text. `anchor = 33` is at the end. |

This JSON example is licensed under the [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/).

```json
{
  "version": "0.3",
  "metadata": {
    "message_id": "m-01",
    "conversation_id": "dialog-7",
    "sender": { "id": "p-7", "name": "Kim" },
    "receiver": { "id": "a-2", "name": "Nova" },
    "timestamp": "2026-12-02T10:15:00Z",
    "language": "en-US",
    "communication_channels": ["audio", "video"]
  },
  "communication": {
    "verbal": {
      "text": "Hi, how are you? I'm doing great!",
      "origin": {
        "kind": "observed",
        "source": { "type": "model", "id": "transcript-a" },
        "confidence": 0.97
      }
    },
    "annotations": [
      {
        "dimension": "nonverbal", "signal": "facial_expression", "channel": "video",
        "span": [0, 14], "value": "smile",
        "origin": {
          "kind": "observed", "source": { "type": "model", "id": "vision-a" },
          "confidence": 0.92
        }
      },
      {
        "dimension": "paraverbal", "signal": "pitch_hz", "channel": "audio",
        "span": [0, 16], "value": 180,
        "origin": {
          "kind": "measured", "source": { "type": "software", "id": "audio-a" },
          "uncertainty_abs": 3, "note": "Median across voiced segments."
        }
      },
      {
        "dimension": "temporal", "signal": "pause", "channel": "audio",
        "anchor": 16, "duration_ms": 400,
        "origin": {
          "kind": "measured", "source": { "type": "software", "id": "audio-a" }
        }
      },
      {
        "dimension": "paraverbal", "signal": "speech_rate", "channel": "audio",
        "span": [17, 33], "value": 1.2,
        "baseline": "4 spoken syllables per second, excluding pauses",
        "origin": {
          "kind": "measured", "source": { "type": "software", "id": "audio-a" }
        }
      },
      {
        "dimension": "paraverbal", "signal": "emphasis", "channel": "audio",
        "span": [27, 32], "value": 0.8,
        "origin": {
          "kind": "observed", "source": { "type": "model", "id": "prosody-a" }
        }
      },
      {
        "dimension": "contextual", "signal": "setting",
        "global": true, "value": "Indoor conversation",
        "origin": {
          "kind": "declared", "source": { "type": "person", "id": "p-7" }
        }
      }
    ]
  }
}
```

The smile detected in the video overlaps the pitch measurement from the audio during the question. Whether the smile continued through the “u” in “you” is unspecified. The pause is anchored between characters. The emphasis on “great” falls inside the span covered by the speech-rate measurement. The value `0.8` quantifies emphasis, while the smile's `0.92` quantifies detection confidence.

### 8.3 Wordless reply

Nova responds with a generated nod for the avatar. A standalone annotation provides the content. The `reply_to` field identifies the message Nova is answering.

This JSON example is licensed under the [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/).

```json
{
  "version": "0.3",
  "metadata": {
    "message_id": "m-02",
    "conversation_id": "dialog-7",
    "reply_to": "m-01",
    "sender": { "id": "a-2", "name": "Nova" },
    "receiver": { "id": "p-7" },
    "communication_channels": ["video"]
  },
  "communication": {
    "annotations": [
      {
        "dimension": "nonverbal", "signal": "gesture", "channel": "video",
        "standalone": true, "value": "nod",
        "origin": {
          "kind": "generated", "source": { "type": "software", "id": "avatar-a" }
        }
      }
    ]
  }
}
```

### 8.4 Intelligible wording with distorted audio

Kim's words are intelligible. In this example, clipping prevents reliable detection of vocal delivery and speech rhythm. The message conveys the recovered wording and the known technical issue.

This JSON example is licensed under the [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/).

```json
{
  "version": "0.3",
  "metadata": {
    "message_id": "m-03",
    "sender": { "id": "p-7" },
    "receiver": { "id": "a-2" },
    "communication_channels": ["audio"]
  },
  "communication": {
    "verbal": {
      "text": "Okay, see you tomorrow.",
      "origin": {
        "kind": "observed",
        "source": { "type": "model", "id": "transcript-a" }
      }
    },
    "annotations": [
      {
        "dimension": "technical", "signal": "channel_issue", "channel": "audio",
        "global": true, "value": "clipping",
        "origin": {
          "kind": "observed",
          "source": { "type": "software", "id": "audio-a" },
          "note": "Clipping prevents reliable detection of vocal delivery and speech rhythm."
        }
      }
    ]
  }
}
```

### 8.5 Separate messages for voluntary clarification

Kim says “That was quick.” and smiles. Message `m-10` contains the words spoken and the observed smile. Kim and Lea then each decide to share two personal statements. Each row represents a separate Communication JSON message.

| Message | Sender | Kind of disclosure | Core text |
|---|---|---|---|
| `m-11` | Kim | Intention | “I wanted to compliment your work.” |
| `m-12` | Kim | Feeling | “I felt relieved at the time.” |
| `m-13` | Lea | Interpretation | “At first, I took your remark as criticism.” |
| `m-14` | Lea | Feeling | “I felt uncertain afterward.” |

The following data represents `m-11`. The wording conveys the kind of disclosure. The `reply_to` field references the original contribution.

This JSON example is licensed under the [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/).

```json
{
  "version": "0.3",
  "metadata": {
    "message_id": "m-11",
    "sender": { "id": "p-kim" },
    "receiver": { "id": "p-lea" },
    "reply_to": "m-10",
    "communication_channels": ["text"]
  },
  "communication": {
    "verbal": {
      "text": "I wanted to compliment your work.",
      "origin": {
        "kind": "declared",
        "source": { "type": "person", "id": "p-kim" }
      }
    }
  }
}
```

### 8.6 A deliberately false statement

Kim tells Lea, “I sent the file.” Kim wants Lea to believe the file is on its way, even though Kim has yet to send it. The words spoken are recorded as a claim in the core text. An audible pause can be recorded separately as an observed timing signal. The statement and the pause alone leave open whether and why Kim intended to deceive. If Kim later explicitly discloses their intention, Kim sends a new message under Section 4.5.

Lea also receives a message indicating that the transfer log contains no record of the file being sent at the time in question. Each piece of information retains its source. Lea may interpret the discrepancy as a sign of possible deception. A mistake or an incomplete log could also explain it. If Lea chooses to share that suspicion, she sends it as her own interpretation under Section 4.5, in the core text of a new message. For example, “I suspect you were trying to mislead me about sending the file.”

## 9. JSON Schema and additional validity rules

The following schema applies to a single Draft 0.3 Communication JSON message. It validates required fields, the relationship between the channel list and annotations, value types, signal names, and the structure of text references. Assessing whether a message represents all the required signals that could be captured under Section 4.4 requires access to the source. [JSON Schema Draft 2020-12](https://json-schema.org/draft/2020-12)

The embedded schema is licensed under the [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/). It is also available as [communication.schema.json](schema/communication.schema.json).

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "UHCP Communication JSON 0.3",
  "type": "object",
  "additionalProperties": false,
  "required": ["version", "metadata", "communication"],
  "properties": {
    "version": { "const": "0.3" },
    "metadata": { "$ref": "#/$defs/metadata" },
    "communication": { "$ref": "#/$defs/communication" }
  },
  "allOf": [
    {
      "if": { "properties": { "metadata": { "properties": {
        "communication_channels": { "contains": { "const": "text" } }
      } } } },
      "then": { "properties": { "communication": { "required": ["verbal"] } } }
    },
    {
      "if": { "properties": { "metadata": { "properties": {
        "communication_channels": { "contains": { "const": "audio" } }
      } } } },
      "then": { "$ref": "#/$defs/withAudio" },
      "else": { "not": { "$ref": "#/$defs/withAudio" } }
    },
    {
      "if": { "properties": { "metadata": { "properties": {
        "communication_channels": { "contains": { "const": "video" } }
      } } } },
      "then": { "$ref": "#/$defs/withVideo" },
      "else": { "not": { "$ref": "#/$defs/withVideo" } }
    },
    {
      "if": { "properties": { "metadata": { "properties": {
        "communication_channels": { "contains": { "const": "haptic" } }
      } } } },
      "then": { "$ref": "#/$defs/withHaptic" },
      "else": { "not": { "$ref": "#/$defs/withHaptic" } }
    }
  ],
  "$defs": {
    "withAudio": {
      "properties": { "communication": {
        "required": ["annotations"],
        "properties": { "annotations": { "contains": {
          "required": ["channel"], "properties": { "channel": { "const": "audio" } }
        } } }
      } }
    },
    "withVideo": {
      "properties": { "communication": {
        "required": ["annotations"],
        "properties": { "annotations": { "contains": {
          "required": ["channel"], "properties": { "channel": { "const": "video" } }
        } } }
      } }
    },
    "withHaptic": {
      "properties": { "communication": {
        "required": ["annotations"],
        "properties": { "annotations": { "contains": {
          "required": ["channel"], "properties": { "channel": { "const": "haptic" } }
        } } }
      } }
    },
    "string": { "type": "string", "minLength": 1 },
    "natural": { "type": "integer", "minimum": 0 },
    "positive": { "type": "number", "exclusiveMinimum": 0 },
    "unitInterval": { "type": "number", "minimum": 0, "maximum": 1 },
    "participant": {
      "type": "object", "additionalProperties": false,
      "required": ["id"],
      "properties": {
        "id": { "$ref": "#/$defs/string" },
        "name": { "$ref": "#/$defs/string" }
      }
    },
    "metadata": {
      "type": "object", "additionalProperties": false,
      "required": ["message_id", "sender", "receiver", "communication_channels"],
      "properties": {
        "message_id": { "$ref": "#/$defs/string" },
        "conversation_id": { "$ref": "#/$defs/string" },
        "reply_to": { "$ref": "#/$defs/string" },
        "replaces": { "$ref": "#/$defs/string" },
        "sender": { "$ref": "#/$defs/participant" },
        "receiver": { "$ref": "#/$defs/participant" },
        "timestamp": { "type": "string", "format": "date-time" },
        "language": { "$ref": "#/$defs/string" },
        "communication_channels": {
          "type": "array", "minItems": 1, "uniqueItems": true,
          "items": { "enum": ["text", "audio", "video", "haptic"] }
        }
      }
    },
    "source": {
      "type": "object", "additionalProperties": false,
      "required": ["type", "id"],
      "properties": {
        "type": { "enum": ["person", "sensor", "model", "software"] },
        "id": { "$ref": "#/$defs/string" }
      }
    },
    "origin": {
      "type": "object", "additionalProperties": false,
      "required": ["kind", "source"],
      "properties": {
        "kind": { "enum": ["measured", "observed", "declared", "generated"] },
        "source": { "$ref": "#/$defs/source" },
        "confidence": { "$ref": "#/$defs/unitInterval" },
        "uncertainty_abs": { "type": "number", "minimum": 0 },
        "note": { "$ref": "#/$defs/string" }
      },
      "if": { "required": ["uncertainty_abs"] },
      "then": { "properties": { "kind": { "const": "measured" } } }
    },
    "declared": { "properties": { "kind": { "const": "declared" } } },
    "verbal": {
      "type": "object", "additionalProperties": false,
      "required": ["text", "origin"],
      "properties": {
        "text": { "$ref": "#/$defs/string" },
        "origin": {
          "$ref": "#/$defs/origin",
          "properties": { "kind": { "enum": ["observed", "declared", "generated"] } }
        }
      }
    },
    "communication": {
      "type": "object", "additionalProperties": false,
      "properties": {
        "verbal": { "$ref": "#/$defs/verbal" },
        "annotations": {
          "type": "array", "minItems": 1,
          "items": { "$ref": "#/$defs/annotation" }
        }
      },
      "if": { "required": ["verbal"] },
      "then": {
        "properties": { "annotations": { "items": { "not": { "required": ["standalone"] } } } }
      },
      "else": {
        "required": ["annotations"],
        "properties": {
          "annotations": {
            "contains": { "required": ["standalone"] },
            "items": {
              "anyOf": [ { "required": ["standalone"] }, { "required": ["global"] } ],
              "properties": {
                "dimension": { "not": { "const": "verbal" } },
                "signal": { "not": { "const": "speech_rate" } }
              }
            }
          }
        }
      }
    },
    "annotation": {
      "type": "object", "additionalProperties": false,
      "required": ["dimension", "signal", "origin"],
      "properties": {
        "dimension": { "enum": [
          "verbal", "paraverbal", "nonverbal", "spatial", "temporal",
          "appearance", "relational", "psychological", "contextual", "technical"
        ] },
        "signal": { "$ref": "#/$defs/string" },
        "span": {
          "type": "array", "minItems": 2, "maxItems": 2,
          "items": { "$ref": "#/$defs/natural" }
        },
        "anchor": { "$ref": "#/$defs/natural" },
        "global": { "const": true },
        "standalone": { "const": true },
        "channel": { "enum": ["audio", "video", "haptic"] },
        "origin": { "$ref": "#/$defs/origin" },
        "value": { "oneOf": [
          { "$ref": "#/$defs/string" }, { "type": "number" }, { "type": "boolean" }
        ] },
        "duration_ms": { "$ref": "#/$defs/natural" },
        "baseline": { "$ref": "#/$defs/string" }
      },
      "oneOf": [
        { "required": ["span"] }, { "required": ["anchor"] },
        { "required": ["global"] }, { "required": ["standalone"] }
      ],
      "allOf": [
        { "$ref": "#/$defs/vocabulary" },
        {
          "if": { "required": ["channel"] },
          "then": {
            "properties": { "origin": { "properties": {
              "kind": { "enum": ["measured", "observed", "generated"] }
            } } },
            "anyOf": [
              { "properties": {
                "dimension": { "const": "technical" }, "signal": { "const": "channel_issue" }
              } },
              { "properties": {
                "channel": { "const": "audio" },
                "dimension": { "enum": ["paraverbal", "temporal", "contextual"] }
              } },
              { "properties": {
                "channel": { "const": "video" },
                "dimension": { "enum": ["nonverbal", "spatial", "appearance", "contextual"] }
              } },
              { "properties": {
                "channel": { "const": "haptic" }, "dimension": { "const": "nonverbal" }
              } }
            ]
          }
        },
        {
          "if": { "properties": { "signal": { "const": "pause" } } },
          "then": {
            "not": { "required": ["value"] },
            "anyOf": [ { "required": ["anchor"] }, { "required": ["standalone"] } ]
          },
          "else": { "required": ["value"], "not": { "required": ["duration_ms"] } }
        },
        {
          "if": { "properties": { "signal": { "const": "speech_rate" } } },
          "then": {
            "required": ["baseline"],
            "anyOf": [ { "required": ["span"] }, { "required": ["global"] } ]
          },
          "else": { "not": { "required": ["baseline"] } }
        },
        {
          "if": { "properties": { "origin": { "properties": { "kind": { "const": "measured" } } } } },
          "then": { "anyOf": [
            { "required": ["value"], "properties": { "value": { "type": "number" } } },
            { "required": ["duration_ms"] }
          ] }
        }
      ]
    },
    "vocabulary": {
      "oneOf": [
        { "properties": {
          "dimension": { "const": "verbal" }, "signal": { "const": "claim" },
          "value": { "$ref": "#/$defs/string" }, "origin": { "$ref": "#/$defs/declared" }
        } },
        { "properties": {
          "dimension": { "const": "verbal" }, "signal": { "const": "rhetorical_style" },
          "value": { "enum": ["irony", "sarcasm", "humor"] }, "origin": { "$ref": "#/$defs/declared" }
        } },
        { "properties": {
          "dimension": { "const": "paraverbal" }, "signal": { "const": "tone" },
          "value": { "enum": ["whispered", "breathy", "pressed"] }
        } },
        { "properties": {
          "dimension": { "const": "paraverbal" }, "signal": { "enum": ["pitch_hz", "speech_rate"] },
          "value": { "$ref": "#/$defs/positive" }
        } },
        { "properties": {
          "dimension": { "const": "paraverbal" }, "signal": { "const": "emphasis" },
          "value": { "$ref": "#/$defs/unitInterval" }
        } },
        { "properties": {
          "dimension": { "const": "nonverbal" }, "signal": { "const": "facial_expression" },
          "value": { "enum": ["smile", "frown", "raised_eyebrows"] }
        } },
        { "properties": {
          "dimension": { "const": "nonverbal" }, "signal": { "const": "gesture" },
          "value": { "enum": ["nod", "head_shake", "wave"] }
        } },
        { "properties": {
          "dimension": { "const": "nonverbal" }, "signal": { "const": "eye_contact" },
          "value": { "type": "boolean" }
        } },
        { "properties": {
          "dimension": { "const": "spatial" }, "signal": { "const": "distance_m" },
          "value": { "type": "number", "minimum": 0 }
        } },
        { "properties": {
          "dimension": { "const": "temporal" }, "signal": { "const": "pause" }
        } },
        { "properties": {
          "dimension": { "const": "temporal" }, "signal": { "const": "duration_ms" },
          "value": { "$ref": "#/$defs/natural" }
        } },
        { "properties": {
          "dimension": { "const": "appearance" }, "signal": { "const": "clothing" },
          "value": { "$ref": "#/$defs/string" }
        } },
        { "properties": {
          "dimension": { "const": "relational" }, "signal": { "const": "form_of_address" },
          "value": { "$ref": "#/$defs/string" }
        } },
        { "properties": {
          "dimension": { "const": "relational" }, "signal": { "const": "relationship_statement" },
          "value": { "$ref": "#/$defs/string" }, "origin": { "$ref": "#/$defs/declared" }
        } },
        { "properties": {
          "dimension": { "const": "contextual" }, "signal": { "const": "setting" },
          "value": { "$ref": "#/$defs/string" }
        } },
        { "properties": {
          "dimension": { "const": "technical" }, "signal": { "const": "channel_issue" },
          "value": { "enum": ["clipping", "dropout", "occluded", "unavailable"] }
        } },
        { "properties": {
          "signal": { "const": "description" }, "value": { "$ref": "#/$defs/string" }
        } },
        { "properties": {
          "signal": { "pattern": "^x-[a-z][a-z0-9_]*(\\.[a-z][a-z0-9_]*)+(?![\\s\\S])" }
        } }
      ]
    }
  }
}
```

A valid message must also satisfy the following content and cross-message rules. These rules supplement structural validation.

1. Every span satisfies `s < e ≤ N` and every anchor satisfies `p ≤ N`, using the actual sequence of scalar values in the message. Verbal annotations and speech-rate indications require core text.
2. The transmission uses unique object keys and valid Unicode scalar values. A timestamp must give a valid calendar date and a UTC reference. Language tags follow Section 4.2.
3. Identifiers, replies, and replacement messages refer to the designated conversation. A reply or replacement must reference a different message.
4. The source, provenance type, and reference must support the specific information provided. A declaration requires an explicit communication. A schema cannot establish provenance or consent, or determine whether a free-text statement is true.
5. The content requirements of Section 4.4 apply to each listed channel. A structural check alone leaves the completeness of capture and the cause of a reported gap unverified.
6. Voluntary disclosures of intention, interpretation, or feelings follow the core-text and message-boundary rules in Section 4.5. The schema checks the structure of an individual message. Whether a participant deliberately made the disclosure and whether it was sent separately depend on the exchange context.

## 10. Privacy and possible uses

A message encoded as text can still reveal characteristics of a voice, visible features, relationships, locations, and information about bystanders. A display name, model identifier, or combination of signals can make a person identifiable. Using a conversation pseudonym and omitting unnecessary dimensions reduces the amount of identifying information exchanged.

The intended recipient, purpose, and channels authorized for that purpose guide how an application handles the exchange. For example, someone may authorize microphone use for transcription while withholding permission to share voice characteristics or background sounds. An application can report a known camera outage as a technical signal without attaching an image or information about bystanders. The recipient ID and source identifier help associate information with the appropriate parties. Authentication, transport encryption, and access controls are the application's responsibility.

The exchange boundary in Section 4.5 concerns direct disclosures of intentions, interpretations, and feelings. Conveyed expressive signals may provide clues even without such a disclosure. The deployment determines whether external services are involved, what information they receive, and what retention arrangements apply. Permission to collect, share, or retain personal information must come from outside UHCP.

An Android assistant, text interface, or avatar can use the same message. A compact view for a language model is an optional application-specific presentation. Draft 0.3 exchanges use only the Communication JSON defined in this document.

## Licensing

The prose in this document is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The marked JSON blocks are licensed under [MPL 2.0](https://www.mozilla.org/MPL/2.0/). Credit **Universal Human Cognition Project (UHCP)** for attribution.
