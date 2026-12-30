---
title: "Microtek I-Lithium WiFi 3000: what the 2.56 kWh home UPS can run"
date: "2026-12-30T12:17:30.000Z"
legacy_url: "/2026/12/microtek-i-lithium-wifi-3000-home-ups.html"
research_id: "AR_1029"
author: "df"
labels:
  - "Batteries"
search_terms: ["Home UPS", "Battery Technology"]
description: "See how the Microtek 3000 feeds selected household circuits, estimate backup time and check what a fridge, water pump or mixer-grinder needs at startup."
---

<p class="article-lead">The Microtek I-Lithium WiFi 3000 combines a 2.56 kWh battery and a 1,680 W inverter in one wall-mounted unit. At an average load of 250 W, it could provide about eight hours of backup if 80% of the stored energy reaches the appliances. Even with a full battery, a water pump can draw more current than the inverter can supply as it starts.</p>

## Quick read

- **Capacity.** The built-in lithium iron phosphate (LFP) battery stores 2.56 kWh nominally. The UPS is rated at **2,000 VA and 1,680 W**.
- **Household circuits.** With acceptable mains power, the output follows the supply. During an outage, the battery powers only the circuits served by the UPS.
- **Motor loads.** A fridge, pump or mixer-grinder may run comfortably on mains and still trip the UPS when starting on battery. Microtek gives no peak current or surge duration for this model.

[Try the runtime calculator and see the research notes](#research-notes)

## How the UPS connects to the house

The simplest way to read the connection diagram is to follow two paths from the house distribution board. Ordinary circuits draw power directly from the grid. The other path supplies the UPS through a grounded three-pin outlet. The UPS has a separate AC output for the appliances or circuits chosen for backup.

<figure class="article-figure">
  <img src="/assets/images/original/2026/12/microtek-i-lithium-wifi-3000-home-ups/microtek-3000-household-power-paths.svg" width="720" height="480" alt="The distribution board feeds mains-only circuits and a grounded socket for the Microtek AC input. The UPS output supplies selected loads. Its built-in battery takes over when mains fail." />
  <figcaption>Household power paths, drawn from the supplied connection diagram and Microtek's manual. A licensed electrical contractor must design and test the fixed wiring.</figcaption>
</figure>

### Detailed connection diagram

The installation drawing shows the grid input marked N and L, the earth terminal on the left and the distribution box terminal strip on the right. The curved cord runs from the mains socket to the UPS AC input. The separate output path runs up to the branch marked Ln. The two small arches show where the neutral line crosses other conductors without joining them.

<figure class="article-figure article-figure-detail">
  <a href="/assets/images/original/2026/12/microtek-i-lithium-wifi-3000-home-ups/microtek-3000-connection-diagram.svg">
    <img src="/assets/images/original/2026/12/microtek-i-lithium-wifi-3000-home-ups/microtek-3000-connection-diagram.svg" width="1080" height="1060" loading="lazy" alt="Open the detailed Microtek connection diagram. The mains socket feeds the AC input, and the separate AC output runs to Ln on the breaker row. Two bridges mark crossings in the neutral path." />
  </a>
  <figcaption>Redrawn from the supplied installation photograph. Select the diagram to open the full-size SVG. Colours distinguish the paths in the drawing.</figcaption>
</figure>

The drawing shows the layout of the connections. A licensed contractor must verify the actual circuit arrangement, isolation, earthing and protection in both supply states. Microtek explicitly warns against connecting the UPS output to the incoming utility supply or a generator. [Microtek manual, pages 14, 22 and 24](https://cms.microtek.in/upload/usermanual/MANUAL-I-Lithium-Wifi-3000-SW-Common--V1-1788555316661.pdf#page=14) and [Indian electrical safety regulations, sections 31, 43 and 44](https://www.cea.nic.in/api/dashboardReports/view-pdf/en/b12a2548-6ac3-43f1-bca4-c205013d6df5).

## What changes when the grid fails?

Microtek calls normal mains operation **line mode**. The output follows the incoming voltage and waveform. When the supply fails or falls outside the accepted range, the unit switches to its battery. On backup, Microtek specifies a pure sine wave at 230 V +/-10% and 50 Hz +/-1 Hz.

| Setting | Mains input range | Practical effect |
| --- | --- | --- |
| Inverter (INV) | 80-290 V | Accepts a wider range of mains voltages |
| UPS | 180-265 V | Switches to backup sooner as mains voltage falls or rises |

The wider range matters if the grid voltage sags. A motor may still see the low mains voltage in INV mode. The manual lists a UPS transfer time of up to 15 ms. The separate side-panel bypass switch and the app's High Power Mode serve different purposes. Microtek gives no separate mains pass-through or bypass current rating in this manual. [Technical specifications](https://cms.microtek.in/upload/usermanual/MANUAL-I-Lithium-Wifi-3000-SW-Common--V1-1788555316661.pdf#page=2), [app settings](https://cms.microtek.in/upload/usermanual/MANUAL-I-Lithium-Wifi-3000-SW-Common--V1-1788555316661.pdf#page=8) and [side panel](https://cms.microtek.in/upload/usermanual/MANUAL-I-Lithium-Wifi-3000-SW-Common--V1-1788555316661.pdf#page=14).

## Can it run a pump, fridge or mixer-grinder?

Consider a water pump that is already running when the power fails. The UPS has to take over the running load. If the tank controller starts the pump five minutes later, the UPS must also supply the starting current. Those are two different tests.

| Appliance | What to check |
| --- | --- |
| Water pump | Starting current, duration and controller type. A soft-start pump can draw less current at startup than a direct-on-line pump. |
| Refrigerator | Compressor restart while other loads are running. Daily energy use helps estimate runtime, while starting demand determines whether the compressor can start. |
| Mixer-grinder | Input power and the starting demand with food in the jar. Check what else may start while the grinder is running. |

In normal mains operation, these appliances may work on a suitably rated circuit. For a backed-up circuit, ask the installer to verify the actual appliance ratings and the UPS limits in both modes. If the pump only needs to run when the grid is available, keeping it on a mains-only circuit leaves the battery available for the fridge, lights and fans. [Microtek's load guidance](https://www.microtek.in/product/power-backup-solutions/best-inverter-for-home-india/listing/i-lithium-wifi-3000-256v-sw-2000va-lithium-inverter), [Grundfos on pump starting](https://www.grundfos.com/us/learn/ecademy/all-courses/grundfos-sq-sqe/sq-sqe-protection-features-soft-start) and [Victron on household motor loads](https://www.victronenergy.com/markets/off-grid/family-home).

## How compact is the installation?

The unit measures 49.65 x 32.2 x 56.65 cm and weighs 47 kg. The integral battery saves the space of a separate battery cabinet. Allow for ventilation too. Microtek specifies 20 cm above and below the unit and 10 cm on either side. The wall must support four times the unit's weight.

The 2.4 GHz Wi-Fi app reports input voltage, battery status, output, load and faults. The built-in charger is rated at 20 A on the battery side. [Product dimensions](https://www.microtek.in/product/power-backup-solutions/best-inverter-for-home-india/listing/i-lithium-wifi-3000-256v-sw-2000va-lithium-inverter), [mounting requirements](https://cms.microtek.in/upload/usermanual/MANUAL-I-Lithium-Wifi-3000-SW-Common--V1-1788555316661.pdf#page=19) and [app status screen](https://cms.microtek.in/upload/usermanual/MANUAL-I-Lithium-Wifi-3000-SW-Common--V1-1788555316661.pdf#page=7).

<details id="research-notes">
<summary><strong>Research notes</strong> <span>Runtime calculator, load checks and sources</span></summary>

### Estimate backup time

Use the average power over the outage. For example, a compressor that draws 150 W for one-third of the time contributes 50 W on average, before any standby consumption. The calculator assumes a full battery. The usable share accounts for energy held in reserve and losses inside the UPS.

<form id="runtime-calculator" class="research-calculator" hidden>
  <div class="inputs">
    <label>Average load (W)
      <input type="number" name="watts" min="1" max="1680" step="any" value="250" inputmode="decimal" required>
    </label>
    <label>Usable energy (%)
      <input type="number" name="usable" min="0.1" max="100" step="any" value="80" inputmode="decimal" required>
    </label>
    <button type="reset">Reset</button>
  </div>
  <output id="runtime-result" aria-live="polite" aria-atomic="true">About 8.2 hours from 2048 Wh at the sockets.</output>
</form>

The battery stores 25.6 V x 100 Ah = **2,560 Wh**. At an assumed 80% usable share, that gives 2,048 Wh. Divide by 250 W to get **8.2 hours**. At 500 W, the same assumption gives **4.1 hours**. These are planning estimates. Microtek publishes no measured runtime curve for these loads.

### Why watts alone can mislead

Watts measure real power. Volt-amperes (VA) measure apparent power, which reflects the current the inverter must supply. A load drawing 1,200 W at a power factor of 0.60 needs 1,200 / 0.60 = **2,000 VA**. It reaches the UPS's VA rating even though it is 480 W below the watt rating. A motor's starting demand adds a separate constraint.

Microtek describes High Power Mode as a short-term option for demanding appliances. The manual gives no numerical limit or duration for that mode. A useful question for the installer is how much starting current the unit can supply and for how long with the other loads already running.

### Sources and limits

The model and manual were checked on 30 December 2026. The product listing identifies SAP code 899-IL1-3000. The manual identifies the Pearl Edition 3000 SW, issue 01 dated 20 July 2026.

<div class="research-sources">

| Source | What it establishes |
| --- | --- |
| [Microtek product listing](https://www.microtek.in/product/power-backup-solutions/best-inverter-for-home-india/listing/i-lithium-wifi-3000-256v-sw-2000va-lithium-inverter) | Model, nominal energy, mass, dimensions and the need to check starting loads |
| [Microtek 3000 SW manual](https://cms.microtek.in/upload/usermanual/MANUAL-I-Lithium-Wifi-3000-SW-Common--V1-1788555316661.pdf#page=2) | Ratings, battery chemistry, switching and protection. See pages 8, 14, 22 and 24 for controls and connections. |
| [Schneider Electric on VA and watts](https://blog.se.com/digital-transformation/it-management/2015/02/20/watts-vs-va-whats-difference-anyway/) | How power factor affects UPS sizing |
| [Grundfos on soft starting](https://www.grundfos.com/us/learn/ecademy/all-courses/grundfos-sq-sqe/sq-sqe-protection-features-soft-start) | Why pump starting methods matter. The example concerns specific pumps. |
| [Central Electricity Authority regulations](https://www.cea.nic.in/api/dashboardReports/view-pdf/en/b12a2548-6ac3-43f1-bca4-c205013d6df5) | Indian requirements for electrical work and protection. The [2026 amendment](https://cea.nic.in/api/dashboardReports/view-pdf/en/58b8a407-9dfd-41cc-a776-5907028138eb) takes effect on 1 April 2027. |

</div>
</details>
