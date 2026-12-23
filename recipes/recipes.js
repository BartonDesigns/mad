// =====================================================
// Recipe page: the board, and three views per recipe.
// URLs: #stout, #stout/walkthrough, #stout/scan
// =====================================================
(function () {
    const VIEWS = [
        { id: 'card', label: 'Recipe card' },
        { id: 'walkthrough', label: 'Walkthrough' },
        { id: 'scan', label: 'Original scan' }
    ];
    const STEP_NAMES = { grain: 'Grain', mash: 'Mash', boil: 'Boil', ferment: 'Ferment', dry: 'Dry hop', chill: 'Lager', pack: 'Package', check: 'Check' };

    const ICONS = {
        malt: '<path d="M12 22V9M12 13c-4 0-6-2-6-5 4 0 6 2 6 5zm0 0c4 0 6-2 6-5-4 0-6 2-6 5zm0 6c-4 0-6-2-6-5 4 0 6 2 6 5zm0 0c4 0 6-2 6-5-4 0-6 2-6 5zM12 9c-2-2-2-5 0-7 2 2 2 5 0 7z"/>',
        hops: '<path d="M12 4V2M12 4c4 0 6 4 5.500 8S14 20 12 22c-2-2-5-6-5.500-10S8 4 12 4zM7.500 8q2 3 4.500 0q2.500 3 4.500 0M6.500 12q2.500 4 5.500 0q3 4 5.500 0M8 16.500q2 3 4 0q2 3 4 0"/>',
        yeast: '<circle cx="9" cy="14" r="6"/><circle cx="17" cy="7.500" r="3.500"/><circle cx="9" cy="14" r="1.500"/><circle cx="18.500" cy="17.500" r="2"/>',
        extras: '<path d="M9 2h6M10 2v7L4.500 19a2 2 0 0 0 1.800 3h11.400a2 2 0 0 0 1.800-3L14 9V2M7 15h10"/>'
    };

    const board = document.getElementById('board');
    const detail = document.getElementById('recipe');
    let recipe = null;
    let view = '';
    let boilTimer = 0;

    function esc(text) {
        return String(text).replace(/[&<>"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
        });
    }

    function icon(name) {
        return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
    }

    // ---------- Board ----------
    function drawBoard() {
        board.innerHTML = Object.keys(RECIPE_GROUPS).map(function (key) {
            const group = RECIPE_GROUPS[key];
            const rows = RECIPES.filter(function (r) { return r.group === key; }).map(function (r) {
                return '<li><a href="#' + r.id + '" data-recipe="' + r.id + '">' + Scenes.pint(r.beer, 1) +
                    '<span><strong>' + esc(r.name) + '</strong><small>' + esc(r.award ? r.award.split(',')[0] + ', ' + r.style.split(',')[0] : r.style) + '</small></span></a></li>';
            }).join('');
            return '<section class="board-group"><h2>' + esc(group.title) + '</h2><p>' + esc(group.blurb) + '</p><ul>' + rows + '</ul></section>';
        }).join('');
    }

    // ---------- Recipe card ----------
    function ingredientGroup(name, title, rows) {
        if (!rows.length) return '';
        return '<section class="ing"><h3>' + icon(name) + title + '</h3><ul>' + rows.map(function (row) {
            return '<li><span class="ing-name">' + esc(row.name) + (row.when ? '<small>' + esc(row.when) + '</small>' : '') + '</span>' +
                (row.amount ? '<span class="ing-amount">' + esc(row.amount) + '</span>' : '') + '</li>';
        }).join('') + '</ul></section>';
    }

    function cardView(r) {
        return '<div class="card-grid"><div class="ingredients">' +
            ingredientGroup('malt', 'Malt', r.malt.map(function (m) { return { name: m[0], amount: m[2] }; })) +
            ingredientGroup('hops', 'Hops', r.hops.map(function (x) { return { name: x[0], amount: x[1], when: x[2] }; })) +
            ingredientGroup('yeast', 'Yeast', r.yeast.map(function (x) { return { name: x[0], when: x[1] }; })) +
            ingredientGroup('extras', 'Extras', r.extras.map(function (x) { return { name: x[0], amount: x[1] }; })) +
            '</div><div class="method"><h3>Instructions</h3><p>' + esc(r.method) + '</p>' +
            '<h3>Reading notes</h3><ul class="notes">' + r.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
            '<div class="actions"><a class="btn btn-primary" href="#' + r.id + '/walkthrough">Start the walkthrough</a>' +
            '<button type="button" class="btn btn-ghost" id="printCard">Print this card</button></div></div></div>';
    }

    // ---------- Original scan ----------
    function scanView(r) {
        const pdf = r.pdf + '#page=' + r.pdfPage;
        return '<div class="scan-head"><p>This is the page the recipe card was transcribed from. If the two disagree, trust the handwriting and let Ron know.</p>' +
            '<a class="btn btn-primary" href="' + pdf + '" target="_blank" rel="noopener">Open the PDF</a></div>' +
            '<div class="scan-pages">' + r.scans.map(function (s, i) {
                return '<img src="scans/' + s + '.webp" width="1105" height="1430" loading="lazy" alt="Scanned log for ' + esc(r.name) +
                    (r.scans.length > 1 ? ', sheet ' + (i + 1) + ' of ' + r.scans.length : '') + '. The recipe card has the same information as text.">';
            }).join('') + '</div>';
    }

    // ---------- Walkthrough ----------
    function walkthrough(r, host) {
        const steps = r.steps.concat([{ scene: 'check', title: 'Quick check' }]);
        const answered = {};
        let index = 0;

        host.innerHTML = '<div class="walk"><div class="walk-head"><span class="walk-pint">' + Scenes.pint(r.beer, 0, 'pint pint-lg') + '</span>' +
            '<ol class="walk-rail">' + steps.map(function (s, i) {
                return '<li><button type="button" data-step="' + i + '"><span>' + STEP_NAMES[s.scene] + '</span></button></li>';
            }).join('') + '</ol></div><div class="walk-body"></div>' +
            '<div class="walk-foot"><button type="button" class="btn btn-ghost" data-move="-1">Back</button><button type="button" class="btn btn-primary" data-move="1"></button></div></div>';

        const body = host.querySelector('.walk-body');
        const back = host.querySelector('[data-move="-1"]');
        const next = host.querySelector('[data-move="1"]');
        const fill = host.querySelector('.walk-pint .pint-fill');

        function pour(level) {
            fill.style.transform = 'translateY(' + ((1 - level) * 58) + 'px)';
        }

        function show(i, moveFocus) {
            clearInterval(boilTimer);
            index = i;
            const step = steps[i];
            if (step.scene === 'check') drawCheck(); else drawStep(step);

            host.querySelectorAll('.walk-rail button').forEach(function (b, n) {
                b.classList.toggle('done', n < i);
                if (n === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
            });
            back.disabled = i === 0;
            next.hidden = i === steps.length - 1;
            if (!next.hidden) next.textContent = 'Next: ' + STEP_NAMES[steps[i + 1].scene].toLowerCase();
            pour(i / steps.length);

            if (moveFocus) {
                const top = host.getBoundingClientRect().top;
                if (top < 0 || top > window.innerHeight * 0.5) host.scrollIntoView({ block: 'start' });
                body.querySelector('h3').focus({ preventScroll: true });
            }
        }

        function drawStep(step) {
            const additions = r.hops.filter(function (x) { return x[3] !== 'dry'; });
            body.innerHTML = '<div class="walk-scene">' + Scenes.draw[step.scene](r, step, additions) +
                (step.scene === 'boil' ? boilControls(additions) : '') + '</div>' +
                '<div class="walk-text"><p class="walk-count">Step ' + (index + 1) + ' of ' + steps.length + '</p><h3 tabindex="-1">' + esc(step.title) + '</h3><p>' + esc(step.text) + '</p>' +
                readout(step, additions) +
                (step.guide ? '<p class="walk-guide">' + esc(MASH_GUIDE) + '</p>' : '') +
                '<div class="walk-why"><strong>Why it matters</strong><p>' + esc(step.why || SCENE_WHY[step.scene]) + '</p></div></div>';
            if (step.scene === 'boil') wireBoil(additions);
        }

        function facts(rows) {
            const kept = rows.filter(function (row) { return row[1]; });
            if (!kept.length) return '';
            return '<dl class="facts">' + kept.map(function (row) {
                return '<div><dt>' + esc(row[0]) + '</dt><dd>' + esc(row[1]) + '</dd></div>';
            }).join('') + '</dl>';
        }

        function readout(step, additions) {
            if (step.scene === 'grain') {
                const total = r.malt.reduce(function (sum, m) { return sum + m[1]; }, 0);
                return '<ul class="grain-key">' + r.malt.slice().reverse().map(function (m) {
                    return '<li><i style="background:' + m[3] + '"></i><span>' + esc(m[0]) + '</span><b>' + esc(m[2]) + '</b><small>' + Math.max(1, Math.round(m[1] / total * 100)) + '%</small></li>';
                }).join('') + '</ul>';
            }
            if (step.scene === 'mash') return facts([['Temperature', step.temp || 'Not recorded'], ['Time', step.minutes ? step.minutes + ' min' : 'Not recorded']]);
            if (step.scene === 'boil') return additionList(additions);
            if (step.scene === 'ferment') return facts([['Temperature', step.temp], ['Time', step.days]]) + gravity(step.readings);
            if (step.scene === 'dry') {
                return facts([['Temperature', step.temp], ['Contact time', step.days]]) + '<ul class="adds">' +
                    r.hops.filter(function (x) { return x[3] === 'dry'; }).map(function (x) {
                        return '<li class="in"><span>' + esc(x[0]) + '</span><b>' + esc(x[1]) + '</b></li>';
                    }).join('') + '</ul>';
            }
            if (step.scene === 'chill') return facts([['Temperature', step.temp], ['Time', step.days]]);
            if (step.sugar) return facts(r.extras.filter(function (x) { return /priming/.test(x[0]); }).map(function (x) { return ['Corn sugar', x[1]]; }));
            return '';
        }

        // Bars show how much of the starting sugar density is left
        function gravity(readings) {
            if (!readings) return '';
            const start = readings[0][1] - 1000;
            return '<div class="gravity"><h4>Gravity readings</h4><ul>' + readings.map(function (g) {
                return '<li><span>' + esc(g[0]) + '</span><i><u style="width:' + ((g[1] - 1000) / start * 100).toFixed(1) + '%;background:' + r.beer + '"></u></i><b>' +
                    (g[1] / 1000).toFixed(g[1] % 1 ? 4 : 3) + '</b></li>';
            }).join('') + '</ul></div>';
        }

        function additionList(additions) {
            return '<ul class="adds">' + additions.map(function (x, i) {
                return '<li data-add="' + i + '"><span>' + esc(x[0]) + '<small>' + esc(x[2]) + '</small></span><b>' + esc(x[1]) + '</b></li>';
            }).join('') + '</ul>';
        }

        // No slider when the sheet gives no hop times
        function boilControls(additions) {
            if (!additions.some(function (x) { return typeof x[3] === 'number' && x[3] > 0; })) return '';
            const total = r.boilMinutes || 60;
            return '<div class="boil"><label for="boilRange">Minutes left in the boil <output id="boilOut" for="boilRange">' + total + '</output></label>' +
                '<input type="range" dir="rtl" id="boilRange" min="0" max="' + total + '" value="' + total + '" step="1">' +
                '<button type="button" class="text-btn" id="boilRun">Run the boil</button></div>';
        }

        function wireBoil(additions) {
            const range = body.querySelector('#boilRange');

            // A hop is in the kettle once the countdown reaches its time.
            // Untimed hops are shown in from the start.
            function update() {
                const left = range ? Number(range.value) : 0;
                additions.forEach(function (x, i) {
                    const at = x[3] === 'steep' ? 0 : x[3];
                    const isIn = !range || at === null || left <= at;
                    body.querySelectorAll('[data-add="' + i + '"]').forEach(function (n) { n.classList.toggle('in', isIn); });
                });
                if (range) {
                    body.querySelector('#boilOut').textContent = left;
                    range.setAttribute('aria-valuetext', left ? left + ' minutes left' : 'Heat off');
                    range.style.setProperty('--pct', (1 - left / Number(range.max)) * 100 + '%');
                }
            }

            if (!range) {
                requestAnimationFrame(function () { requestAnimationFrame(update); });
                return;
            }

            const run = body.querySelector('#boilRun');
            function stop() {
                clearInterval(boilTimer);
                boilTimer = 0;
                run.textContent = range.value === '0' ? 'Run it again' : 'Run the boil';
            }

            // Slider counts down left to right, like the clock on brew day
            range.addEventListener('input', function () { stop(); update(); });
            run.addEventListener('click', function () {
                if (boilTimer) { stop(); return; }
                if (range.value === '0') range.value = range.max;
                run.textContent = 'Pause';
                boilTimer = setInterval(function () {
                    range.value = Number(range.value) - 1;
                    update();
                    if (range.value === '0') stop();
                }, 110);
            });
            update();
        }

        function drawCheck() {
            body.innerHTML = '<div class="check"><p class="walk-count">Step ' + steps.length + ' of ' + steps.length + '</p><h3 tabindex="-1">Quick check</h3>' + r.quiz.map(function (item, q) {
                return '<fieldset data-q="' + q + '"><legend>' + esc(item.q) + '</legend>' + item.options.map(function (o, i) {
                    return '<label><input type="radio" name="q' + q + '" value="' + i + '"><span>' + esc(o) + '</span></label>';
                }).join('') + '<p class="check-result" role="status"></p></fieldset>';
            }).join('') + '<div class="check-done" role="status"></div></div>';

            body.querySelectorAll('input').forEach(function (input) {
                input.addEventListener('change', function () {
                    const set = input.closest('fieldset');
                    const q = Number(set.dataset.q);
                    const item = r.quiz[q];
                    const right = Number(input.value) === item.answer;
                    set.querySelectorAll('label').forEach(function (l) { l.classList.remove('right', 'wrong'); });
                    input.closest('label').classList.add(right ? 'right' : 'wrong');
                    set.querySelector('.check-result').textContent = right ? 'Correct. ' + item.why : 'Not quite, try another.';
                    answered[q] = right;
                    const count = r.quiz.filter(function (_item, n) { return answered[n]; }).length;
                    pour((steps.length - 1 + count / r.quiz.length) / steps.length);
                    body.querySelector('.check-done').innerHTML = count === r.quiz.length
                        ? '<strong>Your pint is full.</strong> <a href="#' + r.id + '">Get the recipe card</a>' : '';
                });
            });
        }

        host.querySelector('.walk-rail').addEventListener('click', function (e) {
            const b = e.target.closest('button');
            if (b) show(Number(b.dataset.step), true);
        });
        back.addEventListener('click', function () { show(index - 1, true); });
        next.addEventListener('click', function () { show(index + 1, true); });
        show(0, false);
    }

    // ---------- Recipe shell and tabs ----------
    function drawRecipe() {
        detail.innerHTML = '<div class="recipe-head">' + Scenes.pint(recipe.beer, 1, 'pint pint-xl') + '<div><h2 id="recipeName" tabindex="-1">' + esc(recipe.name) + '</h2>' +
            '<p>' + esc(recipe.award || recipe.style) + '</p>' + (recipe.brewed ? '<p class="brewed">Brewed ' + esc(recipe.brewed) + (recipe.group === 'celebration' ? ', ' + esc(recipe.style.split(', ')[1]) : '') + '</p>' : '') + '</div></div>' +
            '<dl class="stats">' + recipe.stats.map(function (s) { return '<div><dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd></div>'; }).join('') + '</dl>' +
            '<div class="tabs" role="tablist" aria-label="Recipe views">' + VIEWS.map(function (v) {
                return '<button type="button" role="tab" id="tab-' + v.id + '" aria-controls="panel" data-view="' + v.id + '">' + v.label + '</button>';
            }).join('') + '</div><div id="panel" role="tabpanel"></div>';

        const tabs = Array.from(detail.querySelectorAll('[role="tab"]'));
        tabs.forEach(function (tab, i) {
            tab.addEventListener('click', function () { go(recipe.id, tab.dataset.view); });
            tab.addEventListener('keydown', function (e) {
                const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
                if (!move) return;
                e.preventDefault();
                const target = tabs[(i + move + tabs.length) % tabs.length];
                target.focus();
                go(recipe.id, target.dataset.view);
            });
        });

        board.querySelectorAll('[data-recipe]').forEach(function (a) {
            if (a.dataset.recipe === recipe.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
        document.title = recipe.name + ' | Mad Zymurgists recipes';
    }

    function drawView() {
        clearInterval(boilTimer);
        const panel = document.getElementById('panel');
        panel.setAttribute('aria-labelledby', 'tab-' + view);
        detail.querySelectorAll('[role="tab"]').forEach(function (tab) {
            const on = tab.dataset.view === view;
            tab.setAttribute('aria-selected', String(on));
            tab.tabIndex = on ? 0 : -1;
        });
        if (view === 'walkthrough') walkthrough(recipe, panel);
        else panel.innerHTML = view === 'scan' ? scanView(recipe) : cardView(recipe);
        const print = document.getElementById('printCard');
        if (print) print.addEventListener('click', function () { window.print(); });
    }

    function go(id, nextView) {
        location.hash = nextView === 'card' ? id : id + '/' + nextView;
    }

    function route(first) {
        const parts = location.hash.slice(1).split('/');
        const found = RECIPES.find(function (r) { return r.id === parts[0]; });
        if (!found && !first) return;
        const target = found || RECIPES[0];
        const nextView = VIEWS.some(function (v) { return v.id === parts[1]; }) ? parts[1] : 'card';
        const newRecipe = target !== recipe;
        if (newRecipe) { recipe = target; drawRecipe(); }
        view = nextView;
        drawView();
        if ((newRecipe && !first) || (first && found)) {
            detail.scrollIntoView({ block: 'start' });
            document.getElementById('recipeName').focus({ preventScroll: true });
        }
    }

    drawBoard();
    route(true);
    window.addEventListener('hashchange', function () { route(false); });
})();
