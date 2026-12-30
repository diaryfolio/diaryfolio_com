---
title: "CATL Qilin vs Tesla 4680: battery pack efficiency by weight and volume"
date: "2026-12-30T00:00:00.000Z"
legacy_url: "/2026/12/catl-qilin-vs-tesla-4680.html"
author: "df"
labels:
  - "Batteries"
search_terms: ["Battery Technology", "Electric Vehicles"]
description: "The Zeekr 001 Qilin pack stores about 20% more energy per kilogram than the early Tesla Model Y 4680 pack. How much of that comes from the layout?"
---

<p class="article-lead">The 140 kWh CATL Qilin pack in the 2023 Zeekr 001 stores about 20% more energy per kilogram than the early 4680 pack in the 2022 Tesla Model Y. Yet the cells account for roughly two-thirds of the weight in both packs. Most of the difference comes from how much energy each kilogram of cells stores.</p>

## Quick read

- **Weight.** The estimates work out to **193 Wh/kg** for the Zeekr and **161 Wh/kg** for the Model Y. At those rates, an 80 kWh pack would weigh about 415 kg or 498 kg respectively.
- **Space.** The Zeekr pack stores about **313 Wh/L** using its published outer dimensions. The Model Y would need a complete pack volume of about **228 litres** to match it.
- **Scope.** These figures describe two specific packs. The data covers energy storage. Measuring how much electricity each pack loses during charging and discharging would require a separate test.

[Try the pack calculator and see the research notes](#research-notes)

## How the cells fit together

Qilin is CATL's third-generation cell-to-pack design. In the Zeekr, 216 rectangular cells sit in six rows of 36. CATL combines a cooling plate, a structural crossbeam and a compliant pad in the layer between adjacent cells. The layer carries loads, draws heat from the broad cell faces and flexes as the cells expand. [CATL's Qilin design](https://www.catl.com/en/news/958.html) and [Zeekr pack analysis](https://www.batterydesign.net/zeekr-140kwh-catl-qilin/).

The name 4680 describes a cylindrical cell about 46 mm across and 80 mm tall. In the first Austin-built Model Y packs, Tesla arranged 828 of these cells in four arrays. Curved cooling channels run along the rows and contact the sides of the cylinders. The pack lid also serves as the cabin floor, saving space elsewhere in the car. [Tesla's 2022 production update](https://ir.tesla.com/_flysystem/s3/sec/000156459022014917/tsla-8k_20220420-gen.pdf#page=9), [4680 cell study](https://doi.org/10.1149/1945-7111/ad14d0) and [Model Y cutaway analysis](https://insideevs.com/news/584886/tesla-cyber-rodeo-4680-pack-cutaway-analyzed/).

<figure class="article-figure">
  <img src="/assets/images/original/2026/12/catl-qilin-vs-tesla-4680/cell-layout.svg" alt="Top view of two battery layouts. Flat cooling plates separate rectangular Qilin cells. A curved cooling channel follows the sides of two rows of round Tesla cells." width="640" height="440" />
  <figcaption>Blue shows the coolant paths. Each detail uses its own scale.</figcaption>
</figure>

## Where the weight advantage comes from

The table uses total stored energy before the car reserves a buffer. The inputs come from Battery Design's pack estimates. The Model Y estimate uses a cell from a teardown and a mass breakdown that accounts for the seats and other parts weighed with the pack. [Zeekr 140 kWh Qilin](https://www.batterydesign.net/zeekr-140kwh-catl-qilin/) and [2022 Model Y 4680](https://www.batterydesign.net/2022-tesla-model-y-4680/).

| Pack estimate | Zeekr 001 | Model Y |
| --- | ---: | ---: |
| Total energy | 140 kWh | 71.5 kWh |
| Pack mass | 727 kg | 445 kg |
| Cell mass | 491 kg | 294 kg |
| Cell share of mass | 67.5% | 66.1% |
| Cells (Wh/kg) | 285 | 243 |
| **Pack (Wh/kg)** | **193** | **161** |

Divide the energy by the mass of the cells, then multiply by their share of the pack's weight. For the Zeekr, 285 Wh/kg multiplied by 0.675 gives about 193 Wh/kg.

Suppose Tesla kept its cells and increased their share of pack mass from 66.1% to 67.5%. The result would be about **164 Wh/kg**, a gain of less than 4 Wh/kg. That closes only about a tenth of the 32 Wh/kg gap. The rest comes from the higher energy per kilogram of the Zeekr's cells. The two designs use different cells, so the figures alone cannot tell us how much of that advantage comes from their shape.

The estimates have some uncertainty. Chinese regulatory figures reported for the Zeekr list 200 Wh/kg alongside a mass of 727 kg. Dividing the advertised 140,000 Wh by that mass gives 193 Wh/kg. The table uses the same calculation for both cars. [Electrive's report on the Zeekr filing](https://www.electrive.com/2023/01/04/zeekr-gives-its-001-the-catl-qilin-battery/).

## How much space does each pack need?

The Zeekr pack measures 1,580 by 2,020 by 140 mm. A rectangular box of that size holds 446.8 litres. Dividing 140,000 Wh by 446.8 litres gives **313 Wh/L**. This method counts the space the car needs to accommodate the pack, including the enclosure. [Zeekr pack dimensions](https://www.batterydesign.net/zeekr-140kwh-catl-qilin/).

For the Model Y, the same calculation runs backwards. Divide 71,500 Wh by 313 Wh/L and the result is **228 litres**. A smaller pack would beat the Zeekr on energy per litre. A larger one would fall behind. The Model Y estimate leaves the outer dimensions blank. The often quoted 441 Wh/L from the Texas cutaway uses the volume of the cell modules alone. [Model Y pack data](https://www.batterydesign.net/2022-tesla-model-y-4680/) and [InsideEVs' volume calculation](https://insideevs.com/news/584886/tesla-cyber-rodeo-4680-pack-cutaway-analyzed/).

## What CATL's 72% and 13% claims mean

CATL announced 72% volume utilisation for Qilin in 2022. The choice of boundary matters here too. Using the estimated Zeekr cell dimensions of 39 by 200 by 120 mm, the 216 cells occupy about 202 litres. That is roughly **45%** of the outer box. To reach 72% with those cells, the reference volume would need to be about 281 litres. CATL's launch announcement gives no dimensions for reproducing its 72% figure on this pack. [CATL's launch announcement](https://www.catl.com/en/news/958.html) and [Zeekr cell estimates](https://www.batterydesign.net/zeekr-140kwh-catl-qilin/).

CATL also claimed a 13% advantage over a 4680 system with the same chemistry and pack size. Its English release describes power, measured in kW. Its Chinese release refers to an amount of electricity, which can mean capacity. A 13% increase in stored energy would take a 100 kWh pack to 113 kWh. A 13% increase in power would let it deliver energy faster. CATL gives no test results for the two cars that would establish either gain. [English release](https://www.catl.com/en/news/1013.html) and [Chinese release](https://www.catl.com/news/6693.html).

<details id="research-notes">
  <summary>
  <strong>Research notes</strong>
  <span>Pack calculator, assumptions and sources</span>
  </summary>
  <h3>How much does the Tesla estimate matter?</h3>
  <p>Choose a Model Y estimate or enter your own values. The Zeekr reference stays at 140 kWh and 727 kg.</p>
  <form id="pack-calculator" class="research-calculator" hidden>
    <fieldset>
      <legend>Model Y total energy</legend>
      <div class="choices">
        <button type="button" data-energy="71.5" aria-pressed="true">71.5 kWh <span>Teardown estimate</span></button>
        <button type="button" data-energy="81.2" aria-pressed="false">81.2 kWh <span>Higher cell density</span></button>
      </div>
    </fieldset>
    <div class="inputs">
      <label>Total energy (kWh)
        <input name="energy" type="number" inputmode="decimal" min="0.1" max="10000" step="any" value="71.5" required>
      </label>
      <label>Pack mass (kg)
        <input name="mass" type="number" inputmode="decimal" min="0.1" max="100000" step="any" value="445" required>
      </label>
      <button type="reset">Reset</button>
    </div>
    <output aria-live="polite" aria-atomic="true">
      <span id="input-error" role="alert" hidden>Enter energy between 0.1 and 10,000 kWh and mass between 0.1 and 100,000 kg.</span>
      <span id="results">
        <span class="metric"><b>Zeekr 001</b><strong>192.6 Wh/kg</strong></span>
        <span class="track" aria-hidden="true"><span id="zeekr-bar"></span></span>
        <span class="metric"><b>Model Y</b><strong id="tesla-density">160.7 Wh/kg</strong></span>
        <span class="track" aria-hidden="true"><span id="tesla-bar"></span></span>
        <span id="comparison">Zeekr stores 19.9% more energy per kilogram.</span>
        <span id="volume">The Model Y would need a pack volume of 228.2 L to match the Zeekr's 313.3 Wh/L.</span>
      </span>
    </output>
  </form>
  <h3>How to reproduce the figures</h3>
  <p>For each pack, multiply total kWh by 1,000 and divide by mass in kg. At 445 kg, the 71.5 kWh case gives 160.7 Wh/kg and the 81.2 kWh case gives 182.5 Wh/kg. The estimated Zeekr lead falls from 19.9% to 5.5%. The percentage difference uses the lower density as its baseline. Results use unrounded values.</p>
  <p>The Zeekr enclosure fits inside a box measuring 1.58 x 2.02 x 0.14 m, or 446.8 L. Divide the Model Y's energy in Wh by the Zeekr's Wh/L to find the matching volume. The full Model Y pack volume remains unknown.</p>
  <h3>Where the estimates differ</h3>
  <p>Pack estimates checked on 30 December 2026.</p>
  <dl>
    <dt>Model Y capacity</dt>
    <dd>Battery Design estimates 71.5 kWh from a teardown cell. Its 81.2 kWh case assumes the cells match the energy density of a 5 Ah 2170 cell. Both cases use an estimated 445 kg pack. <a href="https://www.batterydesign.net/2022-tesla-model-y-4680/">Model Y pack analysis</a>.</dd>
    <dt>Zeekr mass and energy</dt>
    <dd>At 727 kg, the reported 200 Wh/kg would imply 145.4 kWh. The calculator uses the advertised 140 kWh. <a href="https://www.electrive.com/2023/01/04/zeekr-gives-its-001-the-catl-qilin-battery/">Regulatory figures</a> and <a href="https://www.batterydesign.net/zeekr-140kwh-catl-qilin/">Zeekr pack analysis</a>.</dd>
    <dt>CATL's 13% claim</dt>
    <dd>The English announcement refers to power. The Chinese version uses the term <span lang="zh">电量</span>, which can mean capacity. Neither specifies a test of these two production packs. <a href="https://www.catl.com/en/news/1013.html" hreflang="en">English announcement</a> and <a href="https://www.catl.com/news/6693.html" hreflang="zh">Chinese announcement</a>.</dd>
  </dl>
</details>
