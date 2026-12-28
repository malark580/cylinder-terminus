// Cylinder Lite 0.1.0 • independent implementation for Cyanide Terminus
// @param: slider | cylinderEffect | 1 Cube, 2 Inside, 3 Fade, 4 Zoom, 5 Spin | 1 | 1-5
(function () {
    "use strict";
    const mode = typeof cylinderEffect === "undefined" ? 1 : Math.round(cylinderEffect);
    const valid = x => !!x && Number(x) !== 0;
    const send = (o, s, a, b) => valid(o) ? r_msg2_main(o, s, a || 0, b || 0) : 0;
    const get = (o, s) => valid(o) && Number(r_responds(o, s)) ? send(o, s) : 0;
    const strings = new Map(), values = new Map();
    function ns(s) {
        if (!strings.has(s)) strings.set(s, r_nsstr(s));
        return strings.get(s);
    }
    const controller = get(r_class("SBIconController"), "sharedInstance");
    const manager = get(controller, "iconManager");
    const folder = ["rootFolderController", "_rootFolderController"]
        .map(k => get(manager, k)).find(valid);
    const root = ["rootFolderView", "rootFolderViewIfLoaded", "folderView", "view"]
        .map(k => get(folder, k)).find(valid);
    const scroll = get(root, "scrollView");
    const list = r_class("SBIconListView");
    if (!valid(scroll) || !valid(list) || !Number(r_responds(scroll, "isDragging"))) {
        log("Cylinder: Home Screen scroll view unavailable.");
        return;
    }
    // KVC boxes UIKit geometry. The bridge only returns integer registers.
    function components(view, key) {
        const box = send(view, "valueForKey:", ns(key));
        return send(send(box, "description"), "componentsSeparatedByString:", ns("{"));
    }
    function firstNumber(str) {
        return Number(send(str, "intValue")) | 0;
    }
    function center(view) {
        return firstNumber(send(components(view, "center"), "lastObject"));
    }
    function bounds() {
        const parts = components(scroll, "bounds");
        if (Number(send(parts, "count")) !== 4) throw Error("Unknown bounds format");
        return [firstNumber(send(parts, "objectAtIndex:", 2)), firstNumber(send(parts, "lastObject"))];
    }
    // Only list views directly in the Home Screen pager share its coordinate system.
    let pages = [];
    function collect() {
        const children = send(scroll, "subviews");
        const n = Math.min(64, Number(send(children, "count")));
        for (let i = 0; i < n; ++i) {
            const child = send(children, "objectAtIndex:", i);
            if (!Number(send(child, "isKindOfClass:", list))) continue;
            const x = center(child);
            const layer = send(send(child, "layer"), "retain");
            if (valid(layer)) pages.push({x, layer});
        }
        if (!pages.length) throw Error("No direct icon pages found");
    }
    function releasePages() {
        for (const page of pages) send(page.layer, "release");
        pages = [];
    }
    const decimal = r_class("NSDecimalNumber"), animation = r_class("CABasicAnimation");
    function number(x) {
        const s = x.toFixed(5);
        if (!values.has(s)) values.set(s, send(send(decimal, "decimalNumberWithString:", ns(s)), "retain"));
        return values.get(s);
    }
    // A transient presentation animation expires even if the JS runner is suspended.
    function show(layer, path, value) {
        const anim = send(animation, "animationWithKeyPath:", ns(path));
        const v = number(value);
        send(anim, "setFromValue:", v);
        send(anim, "setToValue:", v);
        send(anim, "setValue:forKey:", number(0.16), ns("duration"));
        send(layer, "addAnimation:forKey:", anim, ns("cylinder.lite." + path));
    }
    function paint(layer, progress, width) {
        const p = Math.round(progress * 60) / 60;
        switch (mode) {
            case 3: return show(layer, "opacity", 1 - Math.abs(p));
            case 4: return show(layer, "transform.scale", 1 - 0.65 * Math.abs(p));
            case 5: return show(layer, "transform.rotation.z", 2 * Math.PI * p);
            default: {
                const angle = Math.PI * p / 2;
                const shift = Math.sign(p) * (1 - Math.cos(angle)) * width / 2;
                show(layer, "transform.translation.x", mode === 2 ? -shift : shift);
                return show(layer, "transform.rotation.y", mode === 2 ? angle : -angle);
            }
        }
    }
    send(scroll, "retain");
    let timer;
    function tick() {
        try {
            if (!valid(send(scroll, "window"))) throw Error("Pager detached. Reapply on the Home Screen.");
            if (!Number(send(scroll, "isDragging")) && !Number(send(scroll, "isDecelerating"))) {
                releasePages();
                return;
            }
            const [x, width] = bounds();
            if (!(width >= 100 && width <= 4096)) throw Error("Invalid page width");
            if (!pages.length) collect();
            for (const page of pages) {
                const p = (x + width / 2 - page.x) / width;
                if (Math.abs(p) < 1) paint(page.layer, p, width);
            }
        } catch (e) {
            clearInterval(timer);
            releasePages();
            send(scroll, "release");
            for (const v of values.values()) send(v, "release");
            for (const s of strings.values()) send(s, "release");
            log("Cylinder stopped: " + e);
        }
    }
    timer = setInterval(tick, 40);
    log("Cylinder Lite ready. Swipe between Home Screen pages.");
})();
