// =====================================================
// Brew day artwork for the walkthroughs. Drawn from the
// club's own rig: orange cooler mash tun, steel kettle on
// a propane burner, glass carboys. Each scene function
// returns SVG markup for one step.
// =====================================================
const Scenes = (function () {
    const INK = '#1f1610';
    const GROUND = 392;
    let uid = 0;

    const line = 'stroke="' + INK + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
    const edge = 'stroke="var(--art-edge)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"'; // parts drawn over the page, not the cap
    const thin = 'stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

    // Bottle cap behind every scene, a nod to the badge on the logo
    function cap() {
        const points = [];
        for (let i = 0; i < 48; i++) {
            const angle = (i / 48) * Math.PI * 2;
            const r = i % 2 ? 196 : 208;
            points.push((300 + Math.cos(angle) * r).toFixed(1) + ',' + (214 + Math.sin(angle) * r).toFixed(1));
        }
        return '<polygon points="' + points.join(' ') + '" fill="var(--art-cap)"/>' +
            '<circle cx="300" cy="214" r="184" fill="#f7efdd"/>' +
            '<circle cx="300" cy="214" r="172" fill="url(#capGlow)"/>';
    }

    function frame(content, label) {
        return '<svg viewBox="0 0 600 440" role="img" aria-label="' + label + '">' +
            '<defs><radialGradient id="capGlow" cx="50%" cy="42%" r="62%">' +
            '<stop offset="0" stop-color="#ffdc7d"/><stop offset="1" stop-color="#ee961d"/></radialGradient></defs>' +
            cap() +
            '<rect x="40" y="' + GROUND + '" width="520" height="12" rx="6" fill="var(--art-edge)"/>' +
            content + '</svg>';
    }

    function hop(x, y, scale) {
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + (scale || 1) + ')">' +
            '<path d="M0-24V-32" fill="none" ' + thin + '/>' +
            '<path d="M0-24C14-24 19-8 17 5C15 18 6 27 0 32C-6 27-15 18-17 5C-19-8-14-24 0-24Z" fill="#8fb13c" ' + thin + '/>' +
            '<path d="M-14-9Q-7 1 0-9Q7 1 14-9M-17 3Q-8 14 0 3Q8 14 17 3M-12 15Q-6 24 0 15Q6 24 12 15" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' +
            '</g>';
    }

    function bubbles(x0, x1, y0, count, color) {
        let out = '';
        for (let i = 0; i < count; i++) {
            const x = x0 + ((i * 47) % 100) / 100 * (x1 - x0);
            out += '<circle class="rise" cx="' + x.toFixed(0) + '" cy="' + y0 + '" r="' + (3 + (i % 3) * 1.6) + '" fill="' + color +
                '" style="animation-delay:-' + (i * 0.43).toFixed(2) + 's"/>';
        }
        return out;
    }

    // Orange cooler with a cutaway window. "inside" is drawn in the window.
    function cooler(inside, lidOn) {
        const id = 'c' + (++uid);
        return '<clipPath id="' + id + '"><rect x="212" y="142" width="176" height="220" rx="10"/></clipPath>' +
            '<path d="M186 176H166V226H186M414 176H434V226H414" fill="none" ' + line + '/>' +
            '<rect x="186" y="118" width="228" height="' + (GROUND - 118) + '" rx="20" fill="#e2531c" ' + line + '/>' +
            '<path d="M190 160H410M190 206H410M190 252H410M190 298H410M190 344H410" stroke="#b33d10" stroke-width="5"/>' +
            '<g clip-path="url(#' + id + ')"><rect x="212" y="142" width="176" height="220" fill="#3b2413"/>' + inside + '</g>' +
            '<rect x="212" y="142" width="176" height="220" rx="10" fill="none" ' + line + '/>' +
            '<path d="M226 156V340" stroke="#fff" stroke-opacity=".28" stroke-width="8" stroke-linecap="round"/>' +
            '<path d="M414 356H446V374" fill="none" stroke="' + INK + '" stroke-width="16" stroke-linejoin="round"/>' +
            '<path d="M416 356H446V370" fill="none" stroke="#d9dedb" stroke-width="7" stroke-linejoin="round"/>' +
            (lidOn ? '<rect x="176" y="92" width="248" height="34" rx="12" fill="#f2ede2" ' + line + '/><rect x="262" y="76" width="76" height="18" rx="8" fill="#f2ede2" ' + line + '/>' : '');
    }

    function grain(recipe) {
        const total = recipe.malt.reduce(function (sum, m) { return sum + m[1]; }, 0);
        const minHeight = 11;
        const room = 198 - minHeight * recipe.malt.length;
        let y = 362;
        let layers = '';
        recipe.malt.forEach(function (m, i) {
            const height = minHeight + room * (m[1] / total);
            y -= height;
            layers += '<g class="layer" style="animation-delay:' + (i * 0.16).toFixed(2) + 's">' +
                '<rect x="208" y="' + y.toFixed(1) + '" width="184" height="' + (height + 1).toFixed(1) + '" fill="' + m[3] + '"/>' +
                '<path d="M208 ' + y.toFixed(1) + 'H392" stroke="' + INK + '" stroke-width="2.5"/></g>';
        });
        let kernels = '';
        for (let i = 0; i < 9; i++) {
            const color = recipe.malt[i % recipe.malt.length][3];
            kernels += '<ellipse class="kernel" cx="' + (232 + (i * 53) % 136) + '" cy="20" rx="5" ry="10" fill="' + color + '" ' + thin +
                ' style="animation-delay:' + (i * 0.17).toFixed(2) + 's"/>';
        }
        return frame(kernels + cooler(layers, false), 'Cutaway of the orange cooler with the malts stacked in proportion to their weight');
    }

    function mash(recipe, step) {
        const inside = '<rect x="208" y="176" width="184" height="190" fill="#c98b43"/>' +
            '<path class="sway" d="M190 178Q214 166 238 178T286 178T334 178T382 178T430 178V196H190Z" fill="#ecca8f"/>' +
            bubbles(226, 374, 350, 9, '#ecca8f');

        // Clock: wedge shows the share of an hour, a full face for 60 minutes or more
        const minutes = step.minutes || 0;
        const share = Math.min(minutes / 60, 0.9999) * Math.PI * 2;
        const x = 92 + Math.sin(share) * 40;
        const y = 150 - Math.cos(share) * 40;
        const wedge = minutes >= 60 ? '<circle cx="92" cy="150" r="40" fill="#e9a41b"/>' : minutes
            ? '<path d="M92 150V110A40 40 0 ' + (share > Math.PI ? 1 : 0) + ' 1 ' + x.toFixed(1) + ' ' + y.toFixed(1) + 'Z" fill="#e9a41b"/>'
            : '';
        const clock = '<circle cx="92" cy="150" r="54" fill="#fffaf0" ' + line + '/>' + wedge +
            (minutes ? '<path d="M92 150V116M92 150L' + (92 + Math.sin(share) * 30).toFixed(1) + ' ' + (150 - Math.cos(share) * 30).toFixed(1) + '" fill="none" ' + line + '/>'
                : '<text x="92" y="168" class="scene-num" text-anchor="middle">?</text>') +
            '<path d="M92 204V' + GROUND + '" ' + edge + '/>';

        // Thermometer, scaled 140 to 170°F
        const level = step.level ? 300 - (step.level - 140) / 30 * 170 : 300;
        const thermo = '<path d="M492 112A18 18 0 0 1 528 112V292A34 34 0 1 1 492 292Z" fill="#fffaf0" ' + line + '/>' +
            '<circle cx="510" cy="320" r="21" fill="#c2300f"/>' +
            '<rect class="mercury" x="503" y="' + level.toFixed(0) + '" width="14" height="' + (322 - level).toFixed(0) + '" rx="7" fill="#c2300f"/>' +
            '<path d="M534 130H548M534 158H544M534 187H548M534 215H544M534 243H548M534 272H544" fill="none" ' + edge + '/>' +
            (step.level ? '' : '<text x="510" y="210" class="scene-num" text-anchor="middle">?</text>') +
            '<path d="M510 354V' + GROUND + '" ' + edge + '/>';

        return frame(clock + thermo + cooler(inside, true),
            step.temp ? 'Mash in the cooler, thermometer at ' + step.temp : 'Mash in the cooler, temperature not recorded');
    }

    // Additions are grouped by data-add so the boil slider can drop them in
    function boil(recipe, step, additions) {
        const id = 'k' + (++uid);
        let hops = '';
        let slot = 0;
        additions.forEach(function (_add, index) {
            for (let i = 0; i < 2; i++) {
                const x = 212 + (slot * 47) % 178;
                const y = 222 + (slot * 31) % 72;
                hops += '<g class="hop-drop" data-add="' + index + '" style="transition-delay:' + (i * 0.12) + 's">' + hop(x, y, 0.66) + '</g>';
                slot++;
            }
        });
        const steam = [240, 300, 360].map(function (x, i) {
            return '<path class="steam" style="animation-delay:-' + i + 's" d="M' + x + ' 116q-12-14 0-28t0-28" fill="none" stroke="#fffaf0" stroke-width="7" stroke-linecap="round"/>';
        }).join('');
        const flames = [236, 268, 300, 332, 364].map(function (x, i) {
            return '<path class="flame" style="animation-delay:-' + (i * 0.13).toFixed(2) + 's" d="M' + x + ' 372C' + (x - 16) + ' 360 ' + (x - 6) + ' 350 ' + x + ' 338C' + (x + 6) + ' 350 ' + (x + 16) + ' 360 ' + x + ' 372Z" fill="#e8531f" ' + thin + '/>';
        }).join('');
        const tank = '<path d="M430 382H462Q474 382 474 370V340" fill="none" ' + edge + '/>' +
            '<rect x="478" y="262" width="52" height="26" rx="6" fill="none" ' + edge + '/>' +
            '<rect x="454" y="284" width="100" height="' + (GROUND - 284) + '" rx="24" fill="#eef0ec" ' + line + '/>' +
            '<path d="M457 330H551" stroke="#2f62ad" stroke-width="16"/>';
        const kettle = '<clipPath id="' + id + '"><rect x="192" y="150" width="216" height="160" rx="8"/></clipPath>' +
            '<path d="M170 176H146V206H170M430 176H454V206H430" fill="none" ' + line + '/>' +
            '<rect x="170" y="128" width="260" height="200" rx="14" fill="#c9d0cd" ' + line + '/>' +
            '<g clip-path="url(#' + id + ')"><rect x="192" y="150" width="216" height="160" fill="#efe9da"/>' +
            '<rect x="192" y="198" width="216" height="120" fill="' + wort(recipe.beer) + '"/>' +
            '<path class="sway" d="M176 200Q200 186 224 200T272 200T320 200T368 200T416 200T464 200V214H176Z" fill="' + wort(recipe.beer) + '"/>' +
            bubbles(206, 394, 300, 12, '#ffe3a6') + '</g>' +
            '<rect x="192" y="150" width="216" height="160" rx="8" fill="none" ' + line + '/>' +
            '<rect x="160" y="116" width="280" height="20" rx="8" fill="#e4e9e6" ' + line + '/>' +
            '<path d="M170 306H138V326" fill="none" stroke="' + INK + '" stroke-width="16" stroke-linejoin="round"/>' +
            '<path d="M168 306H138V322" fill="none" stroke="#e9a41b" stroke-width="7" stroke-linejoin="round"/>';
        const stand = '<path d="M182 330L166 ' + GROUND + 'M418 330L434 ' + GROUND + '" ' + line + '/>' +
            '<rect x="220" y="372" width="160" height="16" rx="6" fill="#4a423a" ' + line + '/>';
        return frame(steam + tank + stand + flames + kettle + hops, 'Kettle boiling on a propane burner');
    }

    // Wort is paler than the finished pour, so dark beers still show the hops
    function wort(beer) {
        const n = parseInt(beer.slice(1), 16);
        const mix = [n >> 16, (n >> 8) & 255, n & 255].map(function (c, i) {
            return Math.round(c * 0.55 + [214, 132, 40][i] * 0.45);
        });
        return 'rgb(' + mix.join(',') + ')';
    }

    function carboy(cx, tag, beer, options) {
        const id = 'b' + (++uid);
        const body = 'M' + (cx - 18) + ' 124V150C' + (cx - 18) + ' 174 ' + (cx - 74) + ' 172 ' + (cx - 74) + ' 216V366Q' + (cx - 74) + ' 388 ' + (cx - 52) + ' 388H' +
            (cx + 52) + 'Q' + (cx + 74) + ' 388 ' + (cx + 74) + ' 366V216C' + (cx + 74) + ' 172 ' + (cx + 18) + ' 174 ' + (cx + 18) + ' 150V124Z';
        let foam = '';
        if (options.active) {
            for (let i = 0; i < 7; i++) {
                foam += '<circle cx="' + (cx - 66 + i * 22) + '" cy="' + (214 - (i % 2) * 5) + '" r="15" fill="#fff4d6"/>';
            }
        }
        let hops = '';
        if (options.hops) {
            [[-42, 226], [-6, 238], [34, 224], [16, 262]].forEach(function (p, i) {
                hops += '<g class="hop-fall" style="animation-delay:' + (0.25 + i * 0.18).toFixed(2) + 's">' + hop(cx + p[0], p[1], 0.62) + '</g>';
            });
        }
        return '<clipPath id="' + id + '"><path d="' + body + '"/></clipPath>' +
            '<path d="' + body + '" fill="#eaf1ea" fill-opacity=".85"/>' +
            '<g clip-path="url(#' + id + ')"><rect x="' + (cx - 80) + '" y="212" width="160" height="190" fill="' + beer + '"/>' + foam +
            (options.active ? bubbles(cx - 60, cx + 60, 380, 10, '#f3c25a') : '') + hops + '</g>' +
            '<path d="M' + (cx - 58) + ' 232V352" stroke="#fff" stroke-opacity=".4" stroke-width="9" stroke-linecap="round"/>' +
            '<path d="' + body + '" fill="none" ' + line + '/>' +
            '<path d="M' + (cx - 16) + ' 126L' + (cx - 12) + ' 104H' + (cx + 12) + 'L' + (cx + 16) + ' 126Z" fill="#e9a41b" ' + line + '/>' +
            '<g class="' + (options.active ? 'airlock' : '') + '"><path d="M' + cx + ' 104V84" ' + line + '/>' +
            '<rect x="' + (cx - 13) + '" y="48" width="26" height="38" rx="6" fill="#fffaf0" ' + line + '/>' +
            '<path d="M' + (cx - 10) + ' 68H' + (cx + 10) + '" stroke="#5f9fbf" stroke-width="6"/></g>' +
            (tag ? '<path d="M' + (cx - 30) + ' 288H' + (cx + 30) + 'V340H' + (cx - 30) + 'Z" fill="#fffaf0" ' + line + '/>' +
                '<text x="' + cx + '" y="326" class="scene-num" text-anchor="middle">' + tag + '</text>' : '');
    }

    function carboys(recipe, options, label) {
        const two = recipe.carboys.length === 2;
        const art = recipe.carboys.map(function (tag, i) {
            return carboy(two ? [204, 396][i] : 300, two ? tag : '', recipe.beer, options);
        }).join('');
        return frame(art, label);
    }

    function ferment(recipe) {
        return carboys(recipe, { active: true }, recipe.carboys.length === 2 ? 'Two glass carboys fermenting side by side' : 'A glass carboy fermenting');
    }

    function dry(recipe) {
        return carboys(recipe, { hops: true }, 'Hop cones dropping into the fermented beer');
    }

    function chill(recipe) {
        const flake = '<path d="M0-22V22M-19-11L19 11M-19 11L19-11M-6-19L0-13L6-19M-6 19L0 13L6 19" fill="none" stroke="#2f7fa3" stroke-width="5" stroke-linecap="round"/>';
        return frame('<rect x="184" y="24" width="232" height="' + (GROUND - 24) + '" rx="20" fill="#eef2ee" ' + line + '/>' +
            '<path d="M184 108H416" ' + line + '/><path d="M206 52V82" ' + line + '/>' +
            '<g transform="translate(300 66)"><g class="flake">' + flake + '</g></g>' +
            '<rect x="206" y="126" width="188" height="244" rx="10" fill="#bfe0ea" ' + line + '/>' +
            '<g transform="translate(300 366) scale(.66) translate(-300 -388)">' + carboy(300, '', recipe.beer, {}) + '</g>' +
            '<rect x="330" y="46" width="66" height="38" rx="8" fill="' + INK + '"/><text x="363" y="74" class="scene-num scene-num-lit" text-anchor="middle">35°</text>',
            'Carboy resting in a refrigerator at 35 degrees');
    }

    function pack(recipe, step) {
        const xs = step.keg ? [276, 348, 420, 492] : [132, 216, 300, 384, 468];
        const bottles = xs.map(function (x, i) {
            const d = 'M' + (x - 11) + ' 176V222C' + (x - 11) + ' 244 ' + (x - 29) + ' 246 ' + (x - 29) + ' 274V374Q' + (x - 29) + ' 388 ' + (x - 15) + ' 388H' + (x + 15) +
                'Q' + (x + 29) + ' 388 ' + (x + 29) + ' 374V274C' + (x + 29) + ' 246 ' + (x + 11) + ' 244 ' + (x + 11) + ' 222V176Z';
            return '<path d="' + d + '" fill="#6b3413" ' + line + '/>' +
                '<path d="M' + (x - 17) + ' 284V364" stroke="#fff" stroke-opacity=".3" stroke-width="6" stroke-linecap="round"/>' +
                '<rect x="' + (x - 27) + '" y="296" width="54" height="48" fill="#fffaf0" ' + thin + '/>' +
                '<circle cx="' + x + '" cy="320" r="14" fill="' + recipe.beer + '" ' + thin + '/>' +
                '<path class="cap-drop" style="animation-delay:' + (0.2 + i * 0.16).toFixed(2) + 's" d="M' + (x - 16) + ' 178L' + (x - 12) + ' 162H' + (x + 12) + 'L' + (x + 16) + ' 178Z" fill="#e9a41b" ' + line + '/>';
        }).join('');
        const keg = step.keg
            ? '<rect x="104" y="172" width="112" height="' + (GROUND - 172) + '" rx="22" fill="#c9d0cd" ' + line + '/>' +
                '<rect x="116" y="150" width="88" height="26" rx="8" fill="#4a423a" ' + line + '/><path d="M106 224H214M106 336H214" ' + thin + '/>' +
                '<text x="160" y="294" class="scene-num" text-anchor="middle">A</text>'
            : '';
        return frame(keg + bottles, step.keg ? 'One keg and a row of capped bottles' : 'A row of bottles being capped');
    }

    // Small pint glass. level is 0 to 1.
    function pint(beer, level, className) {
        const id = 'p' + (++uid);
        const glass = 'M6 6H42L37 58Q36.500 62 33 62H15Q11.500 62 11 58Z';
        return '<svg class="' + (className || 'pint') + '" viewBox="0 0 48 68" aria-hidden="true">' +
            '<clipPath id="' + id + '"><path d="' + glass + '"/></clipPath>' +
            '<path d="' + glass + '" fill="#fffaf0"/>' +
            '<g clip-path="url(#' + id + ')"><g class="pint-fill" style="transform:translateY(' + ((1 - level) * 58).toFixed(1) + 'px)">' +
            '<rect x="0" y="4" width="48" height="13" fill="#fff0c9"/><rect x="0" y="15" width="48" height="60" fill="' + beer + '"/></g></g>' +
            '<path d="' + glass + '" fill="none" stroke="var(--art-pint)" stroke-width="3.5" stroke-linejoin="round"/></svg>';
    }

    return {
        pint: pint,
        draw: { grain: grain, mash: mash, boil: boil, ferment: ferment, dry: dry, chill: chill, pack: pack }
    };
})();
