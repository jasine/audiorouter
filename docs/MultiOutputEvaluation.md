# Multi-output audio evaluation

## Executive recommendation

AudioRouter can support one application playing through multiple outputs, but
the product should distinguish three cases because they have different timing
and reliability characteristics:

1. Multiple HomePods: productize this first. One OwnTone sender can select
   multiple AirPlay outputs and is the best place to coordinate their timing.
2. Multiple local devices: implement next. This can sound good when every
   device has an independent render path, sample-rate conversion, and clock
   drift correction.
3. Local device plus HomePod: offer only as an experimental music mode until
   AudioRouter can observe the HomePod sender's actual playout clock. A fixed
   local delay can make it pleasant after calibration, but it cannot guarantee
   synchronization across reconnects and network changes.

Do not describe local plus HomePod as synchronized in the first release.

## Current implementation

The application now stores an ordered, de-duplicated output group per app. Old
single-target settings migrate automatically when they are decoded.

- Multiple local outputs share one Process Tap and one private aggregate
  device. The first available local endpoint is the clock source and secondary
  endpoints use Core Audio drift compensation.
- Multiple HomePods are selected together in one OwnTone sender session.
- A mixed local plus HomePod group feeds both paths from the same Process Tap.
  The local side has an adjustable `0...3000 ms` delay for experimental music
  alignment; it is not presented as guaranteed synchronization.
- VPN route viability is checked before AirPlay 2 starts. A HomePod route that
  resolves through a tunnel continues to fall back to Legacy RAOP.
- Unavailable saved outputs remain visible in the output picker and can be
  removed. A route can continue with the available members of its group.

The output picker batches checkbox and delay changes behind one Apply action,
so configuring a group causes one route restart instead of restarting after
every click.

## Expected results

| Output combination | Feasibility | Expected result | Product status |
| --- | --- | --- | --- |
| Multiple HomePods | High | Good for music when all speakers remain in one OwnTone session | Supported after audible multi-room QA |
| Multiple wired/HDMI local devices | High | Good after clock and format handling; minor device-dependent offset is possible | Recommended |
| Local plus Bluetooth | Medium | Noticeable device latency and variable reconnect behavior | Advanced/experimental |
| Local plus HomePod | Medium technically, low for guaranteed sync | Echo without local delay; acceptable for music after calibration | Experimental only |
| Video/game plus HomePod | Low | Network buffering causes visible or interactive latency | Explicitly unsupported |

## Why local plus HomePod is difficult

The local Core Audio endpoint and HomePod do not share a playback clock.

- A local output normally renders after a small Core Audio buffer.
- The HomePod path includes the FIFO, OwnTone startup buffering, network
  transport buffering, receiver buffering, and the HomePod hardware clock.
- Legacy RAOP and AirPlay 2 may use different latency and synchronization
  mechanisms.
- VPN changes, Wi-Fi roaming, sleep/wake, and reconnects can change the
  effective HomePod delay.

Sending the same PCM to both paths immediately therefore produces two audible
events separated by hundreds of milliseconds or more. In the same room this
sounds like an echo rather than a wider sound field.

A fixed delay on the local path can align one session approximately, but it
does not measure the HomePod's real playout time. Even after the initial offset
is calibrated, the Core Audio device clock and HomePod clock can drift. Proper
long-running synchronization requires both:

1. A mapping from OwnTone/HomePod playout timestamps to Core Audio host time.
2. Continuous, very small sample-rate correction on the local sink.

The current OwnTone control API used by AudioRouter does not provide that clock
bridge. AirPlay 2 PTP is promising, but the current AirPlay 2 path is
experimental and PTP availability alone does not synchronize an unrelated
Core Audio device.

## Recommended architecture

### Route model

Replace the single target with an output group:

```swift
struct RouteOutput: Codable, Hashable {
    let id: String
    let target: OutputTarget
    var enabled: Bool
    var volume: Double
    var delayMilliseconds: Int
}

struct OutputGroup: Codable, Hashable {
    var outputs: [RouteOutput]
    var synchronizationMode: SynchronizationMode
}
```

Keep stable output IDs separate from display names so renaming a HomePod or
reconnecting a display does not silently create a different route.

### Capture and fan-out

Capture the selected application once. Write timestamped PCM blocks to a
broadcast buffer. Every sink must have its own read cursor; a destructive ring
with one shared read position cannot serve multiple devices safely.

Each local sink should own:

- Its own device IOProc and read cursor.
- An `AudioConverter` when the endpoint is not 48 kHz stereo Float32.
- A bounded startup buffer.
- Clock-drift measurement and gradual resampling.
- Independent reconnect and failure state.

For multiple local devices, a private Core Audio aggregate or multi-output
device can provide the first implementation. Choose one reliable endpoint as
the clock source and enable drift compensation for every unsynchronized
secondary endpoint. The render callback must duplicate stereo into every
device channel pair instead of treating the aggregate as one stereo device.

### HomePod sink

Use one OwnTone session for every HomePod in the group. Do not start one sender
per HomePod: independent sender sessions will not share timing and are more
likely to drift or start at different moments.

The HomePod sink should expose selected, connected, playing, buffered, and
audible-signal states separately. A selected OwnTone output is not proof that
sound reached the speaker.

### Local plus HomePod modes

Offer two explicit behaviors rather than hiding the tradeoff:

- `Low-latency local`: local output starts immediately; HomePod is delayed.
  This is useful only when the outputs are in different rooms.
- `Align for music (experimental)`: delay local playback by a configurable
  value, initially 0-3000 ms, and retain calibration per output combination.

The experimental mode should reset or warn after HomePod reconnect, transport
change, network-interface change, or sender restart because the previous
calibration may no longer be valid.

## Failure and UX requirements

- One failed HDMI, USB, Bluetooth, or HomePod sink must not stop healthy sinks.
- Hot-plugged devices must enter a reconnecting state without destroying the
  output group.
- Show separate status for capture, each local endpoint, and each HomePod.
- Use a master route gain plus per-output gain. Do not assume local hardware
  volume and HomePod volume have the same scale or capabilities.
- Prevent feedback when the captured application or system output changes.
- Re-evaluate HomePod reachability on active-interface and route changes; keep
  the existing AirPlay 2 to legacy RAOP fallback policy per session.
- Persist device capabilities and calibration only as hints, then validate them
  again when a route starts.

## Delivery plan

### Phase 1: HomePod multi-room hardening (implemented, hardware soak pending)

- Keep all HomePods in one OwnTone session.
- Persist the selected HomePod set.
- Add audible-signal and reconnect diagnostics.
- Test start alignment, 30-minute drift, volume changes, sleep/wake, and VPN
  interface changes on at least two HomePods.

Estimated engineering effort: 2-4 days plus hardware soak testing.

### Phase 2: Multiple local outputs (implemented, device-matrix QA pending)

- Introduce output groups and per-sink state.
- Add broadcast PCM buffering and independent readers.
- Add format conversion and drift correction.
- Isolate endpoint failures.
- Test built-in, HDMI/DisplayPort, USB, and Bluetooth combinations.

Estimated engineering effort: 1-2 weeks plus device-matrix testing.

### Phase 3: Experimental local plus HomePod (implemented, calibration QA pending)

- Feed local and HomePod sinks from the same timestamped capture.
- Add adjustable local delay and per-group calibration.
- Reset calibration on transport/network changes.
- Clearly label music-only limitations.

Estimated engineering effort: 4-7 days after Phase 2. This produces useful
approximate alignment, not a synchronization guarantee.

### Phase 4: True cross-transport synchronization

- Add sender-side playout timestamp telemetry.
- Map the sender clock to Core Audio host time.
- Continuously estimate offset and drift.
- Apply bounded local resampling without audible pitch changes.

Estimated engineering effort: several weeks and potentially an OwnTone patch.
Feasibility remains dependent on reliable sender/receiver timing telemetry.

## Acceptance criteria

HomePod multi-room is ready when two speakers start close enough to avoid a
distinct echo and remain aligned during a 30-minute music test.

Multiple local outputs are ready when mixed-clock devices play for 30 minutes
without growing skew, underruns, or one endpoint failure terminating the group.

Experimental local plus HomePod is ready when a user can calibrate the local
delay, reconnect behavior is explicit, and the UI never labels the result as
fully synchronized. True synchronization requires automated long-running
offset and drift measurements, not a one-time listening check.
