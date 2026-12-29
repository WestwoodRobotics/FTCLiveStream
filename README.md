# 📹 FTCLiveStream 🔴

A **reimagined** live experience, designed by roboticists for **everyone**.  
presented by **FRC Team 2583 Orange Dynamite**

FTCLiveStream adds custom overlays, low-latency cameras, and automatic field switching to a *FIRST*® Tech Challenge stream in OBS. It follows the event through FTC Live, so scores, results, and awards appear on their own.

> [!NOTE]
> The default branch, `BIOBUZZ`, is for the 2026-2027 season. This project is still in development.

## Quick start

To see the graphics without an event, install [Bun](https://bun.sh), then:

```sh
git clone https://github.com/WestwoodRobotics/FTCLiveStream.git
cd FTCLiveStream
(cd overlays && bun install --frozen-lockfile)
(cd switcher && bun install --frozen-lockfile)
bun run demo
```

This opens the overlays and switcher with fake data. Press `.` on either page for its controls. See [Demo](#demo).

## Setup

### Prerequisites

- A Mac running OBS, with [Bun](https://bun.sh) installed.
- FTC Live for BIOBUZZ, version 8.0.3 or newer.
- For cameras: Raspberry Pi 5s, a PoE switch, and a USB Ethernet adapter for the Mac. See [pi/README.md](pi/README.md).

### One-time setup

```sh
bun run setup
```

This installs each app's dependencies from its lockfile. It also gives each of the Mac's wired Ethernet adapters a fixed address on the camera network, 10.0.100.0/24, next to its normal address. The cameras then stay at the same addresses on any network. Run it again after plugging in a new Ethernet adapter.

Then set up each camera once, following [pi/README.md](pi/README.md).

### At the event

1. Plug the cameras and the Mac into the PoE switch, and the switch into the scoring router.
2. Join the venue Wi-Fi for internet, and keep Wi-Fi first in the Mac's network service order.
3. Get the FTC Live address and event code from the scoring computer, then run:

   ```sh
   bun run start <ftclive-host[:port]> <event-code> "<region>" "<level>"
   ```

   For example: `bun run start 192.168.1.101 ustxcmp Texas Championship`. Type the event code in lowercase; FTC Live sends no match data for an uppercase one. The region and level are the text at the top left and top right of the overlays.

4. Fix anything the checks mark FAIL, then paste the printed URLs into OBS browser sources. On camera sources with a mic, check "Control audio via OBS", and set the audio offset measured with `tools/av-sync.py` (see [pi/README.md](pi/README.md#audio-and-video-sync)).
5. Leave the terminal open. It beeps when a camera or FTC Live drops.

OBS needs Local Network access to reach FTC Live, under System Settings, Privacy & Security, Local Network. The camera pages don't, because the `cam` app relays each stream through localhost.

### Commands

Run these from the repo folder.

| Command | What it does |
| --- | --- |
| `bun run setup` | Installs dependencies and sets up the camera network |
| `bun run start` | Starts all three apps, checks the setup, and prints the OBS URLs |
| `bun run demo` | Opens the overlays and switcher with fake data |

### Apps

Each app is its own SvelteKit package. Run `bun run dev` inside one to start just that app, and `bun run check` to check its types.

| App | Port | URL parameters |
| --- | --- | --- |
| `overlays` | 5173 | `host` (FTC Live `host:port`), `code` (event code), `region`, `level` |
| `cam` | 23456 | `url` (camera stream), `fps`, `rotate` (degrees, default `180`), `mm` |
| `switcher` | 17113 | `ws` (FTC Live display socket), `field1` and `field2` (camera pages), `obs`, `obsUrl`, `obsPassword` |

On the switcher, press `.` to show or hide its controls.

### Demo

`bun run demo` opens the overlays and switcher with fake data, so you can test graphics and switching without FTC Live, cameras, or OBS. Run it inside `overlays` or `switcher` to open just that one. Press `.` on either page for its controls. The demo uses ports 5174 and 17114, so it can run next to the real pages.

### Security

- No passwords or keys live in this repo. Pi logins come from the user you create when flashing each card, and SSH asks for the password each time.
- `bun run start` serves all three apps to every device on the Mac's networks, so other computers can open them. Only use networks you trust.
- The `cam` relay only forwards `http://` streams ending in `.ts`, so it can't fetch other pages.
- To let the `switcher` control OBS, pass an OBS WebSocket password with `obsPassword` and keep OBS WebSocket authentication on.
- Camera streams are unencrypted and unauthenticated on the camera network. Keep cameras on the PoE switch, not on public Wi-Fi.

## Design

Our custom overlays are designed with every viewer in mind. From the first-time parents to the seasoned FTC members, we aimed to maximize accessibility with our overlays.

Efficiency sits at the core of our design. Every icon has been crafted or selected to best represent their respective labels while maintaining simplicity. We didn't cheap out on features, however, as we also focused on information density. Our custom design is able to display significantly more critical game-related information while covering up less of the frame, providing for a superior viewing experience.

The result is a library of WebP images scaled for 4K resolution, in [overlays/src/lib/assets](overlays/src/lib/assets). The original designs and mock-ups are viewable through [Sketch](https://sketch.com/s/18e172c0-7dc7-40a2-8038-ae110b2ddd0c). Our own designs share this repository's license; see [Copyright](#copyright) for what isn't ours.

## Legal

### Disclaimer

*FIRST*®, *FIRST*® Tech Challenge, FTC®, *FIRST*® CANOPY™, BIOBUZZ™, and all accompanying logos as they are created, are trademarks of For Inspiration and Recognition of Science and Technology (*FIRST*®) (www.firstinspires.org). These trademarks are used by special permission of _FIRST_ which is not overseeing, involved with, or responsible for this activity, product, or service. © 2026 *FIRST*®. Used by special permission. All rights reserved.

### Copyright

© 2026-2027 FRC Team 2583 Orange Dynamite and Contributors.  
© 2025-2026 FTC Team 20240 Slingshot and Contributors, who created the original project.

Released under the [MIT License](LICENSE). The license doesn't cover material that belongs to others:

- *FIRST*® logos, season artwork, win videos, and FTC Live sounds belong to *FIRST*® and its sponsors.
- Team avatars belong to their teams.
- The [Inter](https://rsms.me/inter/) font uses the SIL Open Font License.
