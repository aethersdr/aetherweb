# Roadmap — AetherSDR

> What AetherSDR has shipped, what is being built now, and why new radio families are deliberately paused until the headless engine split is finished.

Source: <https://www.aethersdr.com/roadmap>

Roadmap

## One engine, many front ends

AetherSDR is being split in two: an engine that owns the radio, and an interface that talks to it over a versioned protocol. Everything here either builds toward that split or waits for it. Phases are an order of work, not dates — a piece ships when it is right rather than when a calendar says so.

Release view

Progress Tracker

Expand all categories

Collapse all categories

19 releases · 130 entries · newest on the right

v26.7.1 Released, 2 Jul 2026 The 3D stacked-trace spectrum

Spectrum & Display2 entries

**3D stacked-trace spectrum**

Perspective FFT history with floor-anchored ridges, drawn on the GPU.

**60 fps panadapters**

The spectrum path reaches 60 frames per second.

Receive & Audio1 entry

**In-process NVIDIA BNR**

Broadband noise reduction without a separate helper process.

Transmit & CW1 entry

**Transmit meter readouts**

Numeric readouts alongside the transmit meters.

v26.7.2 Released, 12 Jul 2026 An MCP server, the backend seam, BNR on RTX 50-series

Receive & Audio1 entry

**BNR on RTX 50-series**

NVIDIA broadband noise reduction running on the current generation.

Data Modes & Spotting1 entry

**D-STAR over ThumbDV**

Local digital voice through a ThumbDV dongle.

Automation & Agents1 entry

**An MCP server for AI agents**

The application exposes its own actions to agents over MCP.

Core & Platform2 entries

**The aetherd radio-backend seam**

The first cut of the interface every radio now sits behind.

**Searchable Radio Setup**

Settings can be found by name rather than by hunting pages.

v26.7.3 Released, 19 Jul 2026 Cross-needle metering and operating polish

Radios1 entry

**Radio, display and slice fidelity**

State follows the radio more closely across display and slice controls.

Station Control1 entry

**Cross-needle meter**

Forward power, reflected power and SWR read from one instrument.

v26.7.4 Released, 26 Jul 2026 Demo mode, on-device speech-to-text, experimental Hermes-Lite 2

Radios1 entry

Experimental **Experimental Hermes-Lite 2**

The first radio family behind the new backend boundary.

Receive & Audio2 entries

**Copy Assist**

On-device speech-to-text over received audio. Nothing leaves the machine.

**NR2 spectral noise reduction**

A second noise-reduction stage alongside the existing ones.

Core & Platform2 entries

**The radio boundary**

Every radio moves behind one internal interface, which is what makes a headless engine possible.

**Demo mode**

A synthetic radio with spectrum and audio, so the application can be explored with no hardware at all.

v26.8.1 Released, 2 Aug 2026 Hermes-Lite 2 grows up, settings move to SQLite

Radios1 entry

**Hermes-Lite 2 grows up**

The experimental backend becomes usable day to day.

Data Modes & Spotting1 entry

**TCI PTT routing fixed**

Transmit requests from TCI clients reach the right place.

Core & Platform3 entries

**The client settings store moves to SQLite**

A durable store replacing the previous file format.

RFC #4603

**The interface follows what the radio can do**

Controls are gated on capabilities the radio reports rather than on its model name.

**Qt 6.8 across every build**

One toolkit version on all three platforms.

v26.8.2 Released, 9 Aug 2026 A third radio family: networked Icom

Radios2 entries

**Networked Icom**

A third radio family, starting with the IC-705 over its network interface.

**Notches and frequency calibration for Hermes-Lite 2**

Manual notches, plus calibration of the radio's frequency reference.

Transmit & CW1 entry

**CW timing to spec**

Element and gap timing measured against the specification rather than by feel.

Station Control1 entry

**SPE Expert amplifiers**

Control and status for the SPE Expert range.

Data Modes & Spotting1 entry

**Three new spot overlays**

More sources drawn over the panadapter.

v26.8.3 Released, 16 Aug 2026 The workspace canvas, an Icom command scheduler, a real BFO

Radios3 entries

**A CI-V command scheduler**

Commands to Icom radios are paced rather than queued blindly.

#5006

**IC-7300MK2 remote controls and meters**

Controls, metering and certification for the MK2.

#4981

**Ask the radio for its own CI-V address**

The address is read from the radio instead of configured by hand.

#4991

Spectrum & Display3 entries

**The workspace canvas**

Panes arranged freely on a canvas, with persistence and a migration from the Classic layout.

#4900

**Named workspaces**

Full recall, profile bindings and pop-out import.

#4964

**Additional canvas windows**

More than one canvas window at a time.

#4971

Receive & Audio1 entry

**A noise blanker and a real BFO for Hermes-Lite 2**

Host-side noise blanking, and a BFO that places the passband where the marker is.

Transmit & CW1 entry

**The transmit voice chain moves to 48 kHz float**

Higher rate and float precision through the whole voice path.

Station Control1 entry

**VK3AMP amplifiers**

Support for the VK3AMP amplifier family.

v26.8.4 Released, 22 Aug 2026 Evidence-backed Icom, client-timed HL2 CW, faster maps

Radios1 entry

**The radio's own mode vocabulary reaches the UI**

Modes are read from the radio rather than mapped onto an assumed list.

#5106

Spectrum & Display1 entry

**Faster PSK Reporter maps**

The reception map redraws noticeably faster.

Receive & Audio1 entry

**Steadier audio and noise reduction**

Fixes across the receive chain and the noise-reduction stages.

Transmit & CW2 entries

**CI-V CW text keying**

Text keying over CI-V, sent as CWK.

#5113

**Client-timed CW on Hermes-Lite 2**

Element timing is generated on the computer, where the keyer's schedule is known.

Station Control1 entry

**Steadier controllers, MIDI and TCI**

Control-surface and TCI handling hold their state more reliably.

v26.9.1 Released, 29 Aug 2026 Globe maps, antenna control and operator polish

Radios2 entries

**Radio-authoritative memories and signalling**

Memory contents and signalling follow the radio rather than a local guess.

**More accurate IC-9700 controls and telemetry**

Controls and readouts match what the radio actually reports.

Spectrum & Display1 entry

**Optional globe projection for PSK Reporter**

The reception map can be drawn on a globe instead of a flat projection.

#5273

Station Control1 entry

**Green Heron Everyware antenna control**

Rotator control from the station, alongside the existing peripherals.

#5209

Data Modes & Spotting1 entry

**RTTY decoder sensitivity**

The decoder copies weaker signals than it previously would.

#5132

Core & Platform1 entry

**System Info gains Threads and Logs tabs**

Diagnostics for support, without leaving the application.

#5246

v26.9.2 Released, 6 Sep 2026 New receivers, multi-band skimming and station control

Radios3 entries

Experimental **Experimental ANAN-G2 reception**

openHPSDR Protocol 2 discovery, a single receive path, spectrum and audio, with live tuning and zoom. Receive only for now.

#5143

Experimental **Experimental RTL-SDR USB reception**

A single slice and panadapter with AM, FM, SSB and CW demodulation, on builds carrying the RTL libraries.

#4862

**Icom identified from the wire**

Model identification and optional wake on connect replace reliance on an editable network nickname.

#5438

Transmit & CW2 entries

**Recordings capture sent CW**

Client-side recordings capture the keyed signal instead of microphone input.

#5278

**CWX sidetone follows the keyer**

The sidetone tracks the keyer's scheduled edges rather than drifting from them.

#5129

Station Control2 entries

**SPE floating front panel**

A live amplifier LCD mirror with guarded front-panel keys.

#5393

**TelePost LP-100A wattmeter**

Readings over local serial or a serial-to-network proxy. Read-only in this first version.

#5320

Data Modes & Spotting2 entries

**Four concurrent TCI DAX IQ subscriptions**

Several CW skimmers through one TCI server. Receivers on one panadapter share its IQ stream.

#4951

**KiwiSDR directory from the CDN mirror**

The public-receiver browser reads its directory from the AetherSDR mirror, and stale data is advisory rather than fatal.

#5445, #5449

Core & Platform1 entry

**Headless engine and packaging**

Further work toward the engine that runs with no interface attached.

v26.9.3 Released, 13 Sep 2026 A Tools-first menu bar, live map overlays and APRS digipeating

Interface3 entries

**A Tools-first menu bar**

The operating tools collect under one Tools menu, placed ahead of View.

#5595

**Clock-aligned waterfall time markers**

UTC-labelled lines pinned to the rows they were captured with. Off by default.

#5538

**Runtime Monitor Overview**

CPU, resident memory and GUI tick lag as cards and charts over 1 min to 1 h.

#5427, #5531

Data Modes & Mapping2 entries

**NOAA weather radar and NASA city lights**

Two PSK Reporter map layers, with radar playback and retry handling.

#5477, #5479

**APRS WIDE1-1 fill-in digipeater**

Explicit per-session arming that is never restored from settings.

#5562

Radios2 entries

**Web-888 as its own receiver family**

The KiwiSDR receive path tells Web-888 apart and replays its waterfall setup.

#5530

**Backend contract pinned by tests**

The IRadioBackend threading and lifetime rules are tested, and capability bools are frozen.

#5573

v26.9.4 Released, 20 Sep 2026 AetherRX and AetherTX as one window each, Neural Noise Reduction and global precipitation

Audio & DSP3 entries

**AetherRX and AetherTX, one window each**

The stage column is the chain: enable and drag each stage into order.

#5805, #5819

**WDSP 2.10 and Neural Noise Reduction**

NNR joins as the seventh client-side NR method.

#5686, #5687

**S-meter reads the average**

Raw-IQ backends stop reading a decaying peak-hold that sat 11–14 dB high.

#5785

Radios2 entries

**The Hermes-Lite 2 transmits through WDSP**

The TXA modulator is the default, the ALC only reduces, and the dBm reference is derived.

#5747, #5779, #5753

**ANAN-G2 droop correction from the gateware**

An unswept radio gets a corrected FFT on first connect.

#5549

Station Control1 entry

**TGXL and PGXL front panels**

Both 4O3A applets lay out like the device's own panel, and the tuner meters from its own peak.

#5676, #5694, #5845

Engine2 entries

**Global precipitation on the map**

An opt-in LibreWXR overlay with regional radar backups.

#5705

**aetherd transmit grants**

Credential-bound TX grants with a qualified Flex PTT handoff. Startup stays disarmed.

#5830

v26.9.5 Released, 27 Sep 2026 Split remembers your audio, the chain windows gain live controls and noise reduction goes stereo

Audio & Operating3 entries

**Split remembers your audio arrangement**

With Monitor TX (Hold) and Split Up 1 / 5 / 10 kHz.

#5922

**AetherRX and AetherTX live controls**

BYPASS, REC and PLAY at the foot of each stage column, and TX Playback.

#5913

**Stereo noise reduction on every method**

Each ear keeps its own antenna, and a pan lands instantly.

#5971

Radios3 entries

**The Hermes-Lite 2 hears 84 ms sooner**

Minimum-phase receive filtering outside CW, and no PA carrier after an unkey.

#5954, #5850

Experimental **ANAN-G2 panadapter, S-meter and noise blanker**

WDSP's display analyzer at one point per pixel, plus RF-gain attenuation.

#5814, #5818, #5824

**The IC-7300MK2 is supported**

Over built-in Ethernet/RS-BA1, with no experimental badge.

#5871

Interface2 entries

**A Window menu**

Open windows listed, with Minimize, Zoom and Full Screen.

#5891

**One set of meter ballistics**

SmartMTR's attack and release everywhere.

#5847

v26.10.1 Released, 4 Oct 2026 Controls on every radio either work or say why not, a CTR2 relay and authenticated 4O3A accessories

Radios4 entries

**Every control works or says why not**

On a radio without a Flex command plane, each control reaches the radio, is dimmed with its reason, or refuses aloud.

#6044, #6049

**Hermes-Lite 2 squelch, APF, RIT/XIT and FFT AVG**

Plus a working AGC-off level and the CL1 external 10 MHz reference.

#5982, #6050, #6109, #5980, #5923

Experimental **ANAN-G2 receiver audio and speaker**

AF gain, mute and balance apply, and audio plays through the radio's own speaker.

#5992

Experimental **RTL-SDR confirmed receive state**

Changes publish only once the dongle confirms them, with capture browsing and finer zoom.

#5924

Station Control2 entries

**A CTR2 relay**

The CTR2 Proxy applet relays a CTR2-Max over Wi-Fi today. The USB host side is ready for the CTR2's firmware.

#6090, #6114, #6155

**Authenticated 4O3A accessories**

Direct TGXL, PGXL and Antenna Genius connections send their access code, under a new Peripherals page.

#6008, #6027

Core & Platform2 entries

**Qt 6.12 everywhere**

Every binary and every source build, with a one-command Qt install. The macOS DMGs need 14.4.

#5842, #6055

**Receive controls behind the seam**

Typed backend requests replace 44 raw Flex commands above the seam.

#5907, #5919

v26.10.2 Released, 11 Oct 2026 A unified title bar, a user guide at docs.aethersdr.com and remote operation over CGNAT

Interface4 entries

**One title bar with radio tabs**

Menu, a tab per radio with its link state, audio and window controls in one 52 px bar on every platform.

#6198

**The canon windows**

About, AetherRX, AetherTX, AetherModem, AetherMap, AetherGPS, Connect to Radio and the panadapter header on the AetherSDR style guide.

#6227, #6334, #6339, #6340, #6386

**docs.aethersdr.com**

The user guide with Stable and Next versions, a signed PDF manual and a browser-side Log Analyzer.

#6286, #6294

**DVK import, FFT Smooth and De-comb**

Any WAV imports to the keyer; two trace-shaping sliders on the panadapter.

#6247, #6371

Radios3 entries

Experimental **RTL-SDR WFM stereo and multi-receiver delivery**

Stereo broadcast FM, live PPM, per-receiver squelch, meters and audio feeds, in every official package.

#5973, #6082, #6083

**Hermes-Lite 2 and ANAN-G2 remember where you left them**

Receivers, setpoints, TUNE power, FFT settings, frequency, mode and step restored per radio.

#6259, #6129

**IC-7300MK2 control fixes**

COMP, squelch, front-end interlock and a measured SQL line, with radiocert checks for each class.

#6174, #6175, #6183, #6184, #6205

Core & Platform3 entries

**Remote over CGNAT**

An in-radio Tailscale node for FLEX-8000 and Aurora, with the MTU capped to fit the tunnel.

#6273, #6318, #6319

**Signed Windows builds**

Authenticode on every exe and DLL, shipped firewall rules and a Windows Firewall diagnostics page.

#6307, #6289

**Clean sanitizer runs**

Both weekly sanitizer lanes ran clean for the first time this cycle.

#6173, #6208

v26.10.3 Released, 18 Oct 2026 SmartSDR 4.3 controls, the DeepCW decoder and Auto squelch that stays with its slice

Radios2 entries

**SmartSDR 4.3 controls**

Radio-owned Auto AGC-T, DSP parameter reset, PTT Mic Override and per-band RCA off/TUNE, gated by firmware, hardware and license.

#6508, #6509, #6524, #6445

Experimental **HL2 AM/DSB/FM and RTL SSB/CW/AM/SAM**

TXA adds the HL2 transmit modes; RTL adds receive DSP and selected-decoder audio.

#5977, #6432

Receive & Audio3 entries

**DeepCW**

A neural CW receive decoder beside DeepFist and ggmorse, with pinned upstream model downloads on first use.

#6300

**Auto squelch stays with its slice**

Twelve corrections: per-slice Auto intent and margin, own-pan noise floors and preserved manual thresholds.

#6464

**Local voice recordings**

Twelve 30-second PC-microphone slots with preview, import/export and F1–F12 playback.

#6292

Station Control1 entries

**Elecraft station panels**

KPA500, KAT500 and KXPA100/KXAT100 over serial or raw TCP, with Advanced maintenance.

#5991, #6452, #6475

v26.10.4 Released, 25 Oct 2026 SmartSDR 4.3 Noise Floor Range and CW profiles, an update check and Updates window, and new station hardware

Radios4 entries

**SmartSDR 4.3, continued**

Noise Floor Range, CW profiles, APD state and unsigned amplifier/tuner meter handles.

#6660, #6668, #6659, #6658

**Retina pan cap**

A pan is never requested wider than 3840 pixels, so a FLEX-8600 on 4.3.16 keeps its display output.

#6728

**Icom SCROLL-F panadapter**

The IC-7300MK2, IC-705 and IC-9700 pan tunes in place and scrolls at its margins.

#6688

Experimental **ANAN-G2 band-pass filters**

The receive filter bank follows the tuned frequency, and the speaker amplifier mutes on its own.

#6673

Interface2 entries

**Updates window and update check**

A check at launch, at most once a day, that lights an UPDATE badge, and File → Update... with the download and radio firmware.

#6715, #6717, #6718

**Touch gestures**

Pinch-zoom, press-and-hold right-click and kinetic scrolling on touch screens.

#6772

Station Control2 entries

**RF-KIT RF2K-S**

An amplifier applet over the RF2K-S REST API.

#6596

**CTR2 relay over USB**

Lynovation's CTR2-Max firmware v1.02.00+ relays over USB, with a wide-report link for devices that offer it.

#6698, #6713

Core & Platform2 entries

**HTTPS on upgraded Windows installs**

The installer clears a stale Qt TLS plugin that disabled every HTTPS connection.

#6687

**Typed slice and panadapter lifecycle**

Slice lifecycle, split routing and panadapter/waterfall control behind typed backend requests.

#6619, #6621, #6628

v26.11.1 Released, 1 Nov 2026 Install update on Windows, macOS and Linux

Interface2 entries

**Install update**

Download, check and swap in the new release as AetherSDR exits, on Windows, macOS and Linux.

#6777, #6927, #6810, #6925

**More canon windows**

Callsign Lookup, FreeDV Reporter, Net Scheduler, Memory Channels and four dialogs.

#6753, #6757, #6762, #6931

Radios2 entries

**Remote Access on FLEX-6000, QR sign-in**

A QR code signs the radio in to a tailnet; FLEX-6000 radios install it as a legacy waveform.

#6932, #6945, #6951

**Container environments and radio health**

Edit a SmartSDR 4.3 container's variables; see the radio's storage, memory and CPU.

#6949, #6950

Station Control2 entries

**AetherLab**

An experimental vector network analyzer workspace for the RigExpert Stick Pro.

#6481

**KAT500 recovery**

Tune, Cancel and WAIT recover on a tuner whose idle forward reading is not zero.

#6695

Core & Platform2 entries

**Signed release tarballs**

Every release carries signed Linux and macOS tarballs named in the update manifest.

#6891, #6930

**TCI 2.1**

Protocol 2.1, sample types by name, squelch in dB, split, RIT/XIT and AGC events.

#6861, #6860, #6857, #6858

v26.11.2 Released, 8 Nov 2026 Bug fixes and polish

Radios2 entries

**Hermes-Lite 2 controls that refuse**

MON, VOX, Two Tone and supply telemetry dimmed with a reason on every route; keying only inside a session.

#6893, #6923, #6942, #6944

**NTP time sources**

Manage the radio’s SmartSDR 4.3.16 NTP sources from Radio Setup.

#6954

Interface2 entries

**Windows Snap and macOS fullscreen**

Title-bar drag Snaps again on Windows; no empty strip in macOS fullscreen.

#6830, #7008

**More canon windows**

Theme Editor, Support & Diagnostics and the Help guides.

#7058, #7053, #7050

Station Control2 entries

**TCI and OTRSP**

TCI 2.1 units, Line Out recording, and OTRSP slice focus for contest loggers.

#6958, #6856, #6862, #6622

**Accessory fixes**

TGXL port names, LP-100A data, the flat SWR bar and the transverter ATU lockout.

#6709, #6795, #6739, #7016

Core & Platform2 entries

**Typed backend controls**

CW, radio administration and band-stack recall behind typed requests.

#6646, #6853, #6867

**WDSP 2.11 and render pacing**

WDSP moves to 2.11; the waterfall redraws with the FFT.

#6997, #6915

v26.11.3 Released, 15 Nov 2026 A connection workspace with Locations and operator profiles

Radios2 entries

**The Hermes-Lite 2 is Supported**

Board id 6 on gateware 74 in the desktop app, with ANT or RF1 transmit output.

#7262, #7097, #7098

**IC-7610, IC-7760 and IC-7851**

Experimental shared dual-receiver support; transmit not yet qualified on hardware.

#6912

Interface2 entries

**Connection workspace**

Locations, operator profiles, SmartLink accounts, recent-radio shortcuts and a confirmed handoff.

#6885, #6889

**Keyboard and MIDI actions**

Dozens of new actions from one registry, without moving a saved binding.

#7285

Station Control2 entries

**AetherTX leads with Tube**

Gate and de-esser retired; a look-ahead brickwall limiter on by default.

#7348, #7355

**NTP and GPS**

NTP setup redesigned; AetherGPS shares the radio’s gpsd on the LAN.

#7253, #7271

Core & Platform2 entries

**Typed Flex status**

Every Flex status line through one fenced ingress, as typed observations.

#7183, #6878, #6884

**aetherd remote clients and the update server**

Receive-only remote clients with pairing; updates from updates.aethersdr.com.

#7287, #7351

v26.11.4 Released, 22 Nov 2026 PureSignal on the Hermes-Lite 2

Radios2 entries

**PureSignal on the Hermes-Lite 2**

Adaptive predistortion, with an applet and a feedback-range warning.

#7018, #7087

**An HL2 receiver that survives its own TX**

Keyed gain capped at +8 dB with PureSignal off; running DC removal; NR and ANF.

#7401, #7405, #7423

Station Control2 entries

**Host transmit time-out**

On by default at 180 s; bounds this station's transmissions and latches.

#7404

**TX off delay**

Holds a phone-mode unkey so the speech tail airs.

#7059

Interface2 entries

**WSJT-X Rx/Tx markers**

Each instance's offsets as live brackets on the panadapter and waterfall.

#6999

**Copy Assist live preview**

Provisional text while the model decodes.

#7223

Core & Platform2 entries

**TCI IQ and the extension set**

IQ from the HL2 and an opt-in set of AetherSDR controls.

#6859, #7185

**A 14-file release page**

Signatures, symbols and the Store upload move to updates.aethersdr.com.

#7356

v26.12.1 Released, 29 Nov 2026 AetherFT8 adds receive-only FT8 spotting

Radios2 entries

**AetherFT8 on the radio**

An experimental receive-only FT8 decoder on a FlexRadio, feeding SpotHub and the panadapter.

#7327

**IC-705 Supported, IC-7110 begins**

The IC-705 is fully supported; the IC-7110 starts as experimental receive-only.

#7600, #7507

Station Control1 entry

**Station antenna switches**

RX ANT and TX ANT menus select ports on external switches, starting with the microHAM Trio.

#7416, #7239

Interface1 entry

**Lock view**

Hold a panadapter's range while tuning; Link Rates and per-pan spot markers.

#7359, #7539, #7535

Core & Platform2 entries

**Receive-only remote engines**

A desktop pairs with a remote aetherd engine for tuning and receive controls.

#7339, #7340, #7341, #7369

**Orbit**

The MCP automation bridge is now Orbit, with a badge while an agent is connected.

#7509

v26.12.2 Released, 6 Dec 2026 A CW zero-beat indicator in the VFO flag

Radios2 entries

**Receive-only Icom transverters**

Single-receiver networked Icoms tune transverters in RF frequencies.

#7373

**Dual-receiver Icom antennas and filters**

MAIN and SUB select their own ports; FIL recalls widths saved on the radio.

#7630, #7629, #7696

Station Control1 entry

**Amplifier controls**

KPA500 Operate and Standby from the main panel; RF-KIT tuner state and faults.

#7615, #7678

Interface2 entries

**CW zero-beat indicator**

The active VFO flag shows which way to tune a CW signal.

#7734

**Cross-needle ranging**

The Power & SWR meter picks its range from measured power.

#7614

Core & Platform1 entry

**CAT server limits**

Bounded clients, command data and unread replies.

#7718

v26.12.3 Released, 13 Dec 2026 Advanced DSP for FlexRadio

Radios3 entries

**Advanced DSP for FlexRadio**

The radio's own NR, NRL, NRF, ANF, ANFL and ANFT parameters in one window.

#6617

**Hermes-Lite 2 voice stages**

WDSP's voice stages in the modulator, off by default; a MIC slider that works as PC mic gain.

#7747, #7757

**Icom CW text**

CWK on the IC-7610, IC-7760, IC-7850/7851, IC-9700, IC-7300 and IC-905 profiles.

#7700

Station Control2 entries

**TCI over the CTR2's USB cable**

A USB controller reaches whichever radio AetherSDR is connected to.

#7724

**TCI keying**

cw\_msg follows TCI 2.1; a key-up during unkey is held or refused, never late.

#7682, #7812, #7832

Interface2 entries

**RTTY tuning indicator**

Two markers in the VFO flag, one per tone.

#7762

**Waterfall pinch zoom**

Anchored under the pointer or the fingers' midpoint.

#7836

Core & Platform2 entries

**Memories and net reminders through Orbit**

List, create, edit and delete, each edit checked against its revision.

#7693, #7692

**Shared test objects**

40 widely shared app sources compile once for the tests.

#7846

v26.12.4 Released, 20 Dec 2026 Stronger packet decoding and an ANSI-BBS terminal in AetherModem

Radios3 entries

**Networked Icom**

Sessions on their own thread, host names kept across address changes, and a badge for a repeater shift left on outside FM.

#7780, #7781, #7782, #7783, #8037

**Hermes-Lite 2 microphone and meter**

The AK4951 board's microphone as a transmit source, and a receive level calibration.

#7960, #7844

**SmartLink in the engine**

The desktop and aetherd share one path for accounts, certificates and remote sessions.

#7396

Data Modes & Spotting2 entries

**AetherModem decoding**

Multi-lane 1200 and 300 baud decoding with frame repair, and steadier connected links.

#7786, #7787, #7788

**ANSI-BBS Terminal**

A direct-typing 80-column terminal with classic TNC commands.

#7791

Interface2 entries

**Screen-reader and keyboard access**

Live gauge and scope values, spoken tuner, amplifier and antenna switch status, and 22 4O3A shortcuts.

#7904, #7915, #7944, #7950, #7951, #7969

**LP-500 and LP-700 wattmeters**

Power, SWR, range and channel over USB.

#7858

Core & Platform1 entry

**GCC 16 builds**

CI, both AppImages and source builds with GNU compilers use GCC 16.

#7875

Scroll sideways for earlier releases — the full history is in the changelog.

Expand all deliverables

Collapse all

16 deliverables · 30 steps

Radios Engine Interfaces Across everything Released Committed Tentative Paused

Deliverable

**Shipped**available now

**Building now**in progress

**Next**after the above

**Exploring**designed before built

Radios

**One interface for every radio**Released

Every radio sits behind one internal interface.

shipped

**Hermes-Lite 2**Released

Receive and transmit, signal chain on your computer.

shipped

**Networked Icom**Released

Capabilities read from the radio rather than assumed.

shipped

**ANAN-G2 and RTL-SDR receive**Released

Receive paths for two more families.

shipped

**New radio families**Paused4 steps

Four written or requested, held until the split lands.

paused until the split lands

ColibriNANO — written, in review

paused

Yaesu FT-991 — written, in review

paused

Expert Electronics SunSDR — requested

paused

ADALM-Pluto — requested

paused

The engine

**The engine as a library**Released

What makes a build with no interface attached possible.

shipped

**The control protocol**Committed5 steps

A versioned conversation between engine and interface.

largely landed, finishing now

Versioned envelope and bounded codec

done

Capability descriptor in the handshake

done

Typed resources, snapshots and events

done

Session resync and bounded coalescing

done

An honest capability descriptor before it is frozen

**Transmit arbitration and authorisation**Committed5 steps

One client may key the transmitter; each is authorised separately.

in progress

Engine-owned operation and cancellation guards

Desktop transmit paths migrated

Per-client actor propagation

Scheduled expiry and qualified stop

Queued audio and wire fences

Ships in the same release as the control protocol, never after it.

same release

**Honest capability reporting**Committed3 steps

A control that stops matching the radio is worse than one plainly unavailable.

in progress

Every backend announces its revisions

Panadapter capacity read from the radio

A conformance suite across every backend

**One command path for every radio**Committed3 steps

Today some controls speak a FlexRadio-only dialect that other radios discard.

in progress

Freeze the count so it can only shrink

Move the FlexRadio path behind the boundary

Convert the remaining controls by area

**Spectrum and audio across the network**Committed3 steps

So a remote interface gets the same waterfall as one at the radio.

next

Shared memory on the same machine

Compressed frames over a network link

Bounded queues — newest frame wins

Interfaces

**The native desktop application**Released

Linux, macOS and Windows. Improved throughout, not frozen while the split happens.

shipped, and continuing throughout

**A reference thin client**Committed2 steps

Proof the boundary is complete.

next

Port one pane to speak the protocol

Close whatever the port proves is missing

**A browser interface**Tentative

An interface problem rather than a radio one.

exploring

**Two radios in one session**Tentative5 steps

Design decisions first, code second.

exploring

Who creates and tears down a second session

Audio routing when there are two

Settings and profiles kept apart

Port allocation for the second radio

Which radio a transmit request means

Across everything

**Transmit safeguards**Released

Every intent that can key a transmitter passes the same refusal checks.

shipped, hardened as the split proceeds

Scroll the chart sideways to see later phases.

#### Why new radios are paused

Each additional radio multiplies work on a boundary that is still moving: capability reporting is not yet consistent across the radios we already support, the original FlexRadio path still bypasses part of the new data route, and the conversion of the command path has not started. Adding a seventh and eighth radio now would mean doing each of those conversions twice more, against code that is changing underneath them. Finishing first makes every radio after it cheaper to add and safer to review.

ColibriNANO — parked Yaesu FT-991 — parked Expert Electronics SunSDR — queued ADALM-Pluto — queued

Parked is not declined. Two of these are finished, reviewed contributions waiting on sequencing rather than quality, and the work is credited to the people who wrote it. Radios we already support keep getting fixes throughout.

#### What the labels mean

**Released** is in a build you can download today. **Committed** has been reviewed and is being built or is definitely next. **Tentative** is wanted and thought about, but the design is not settled and it may move. **Paused** is a deliberate hold, not a rejection.

#### Shaping what comes next

This roadmap is written in public and argued about in public. Feature requests, radio support and design disagreements live in the issue tracker, and the decisions behind them are written down rather than announced.

[Issue tracker](https://github.com/aethersdr/AetherSDR/issues) [Discussions](https://github.com/aethersdr/AetherSDR/discussions)
