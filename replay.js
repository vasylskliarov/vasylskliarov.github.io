(() => {
"use strict";
// group and partition are lag in offsets. The rate is a measured change in offsets/s. Never derive them from the gaps between frames.
const frames = [
  { time: 0, group: 1600, partition: 200, rate: null,
    headline: "Take a baseline.",
    note: "Group lag is 1,600 offsets, including 200 on orders/7. The first snapshot gives us a baseline for measuring change." },
  { time: 40, group: 8000, partition: 6600, rate: 320,
    headline: "One partition is falling behind.",
    note: "At 40 s, orders/7 accounts for 100% of positive measured growth. Its lag is rising by 320 offsets per second." },
  { time: 90, group: 18300, partition: 16900, rate: -250,
    headline: "A larger gap is already shrinking.",
    note: "Lag on orders/7 rose from 6,600 offsets at 40 s to 16,900 offsets at 90 s. At 90 s it’s falling by 250 offsets per second." },
  { time: 160, group: 1600, partition: 200, rate: -170,
    headline: "Lag is back at baseline.",
    note: "Group lag is back to 1,600 offsets. Lag on orders/7 is down to 200 offsets and is falling by 170 offsets per second." }
];
const fmt = n => n.toLocaleString("en-US");
const rateLabel = n => n === null ? "Baseline" : (n > 0 ? "+" : "") + n;
const initial = 1;

// Four discrete stops. Elapsed seconds are labels, not interpolation intervals.
const replay = document.querySelector(".console");
const chart = [...replay.querySelectorAll("[data-frame]")];
const slider = replay.querySelector("input");
const previous = replay.querySelector("#prev");
const next = replay.querySelector("#next");
const show = (key, label) => replay.querySelector("#" + key).textContent = label;
let index = initial;

function select(value) {
  index = Math.min(frames.length - 1, Math.max(0, value));
  const frame = frames[index];
  const {time, group, partition, rate, headline, note} = frame;
  slider.value = String(index);
  slider.setAttribute("aria-valuetext", time + " seconds");
  slider.style.setProperty("--progress", 100 * index / (frames.length-1) + "%");
  chart.forEach((bar,i) => bar.setAttribute("aria-pressed", String(i === index)));
  previous.setAttribute("aria-disabled", String(index === 0));
  next.setAttribute("aria-disabled", String(index === frames.length - 1));
  show("time", time + " s");
  show("group", fmt(group));
  show("part", fmt(partition));
  show("rate", rateLabel(rate));
  show("headline", headline);
  show("note", note);
  replay.querySelector('[role=status]').textContent =
    time + " seconds. Group lag " + fmt(group) + " offsets. Partition 7 lag " + fmt(partition) +
    " offsets. " + (rate === null ? "Baseline. " : "Lag change " + rateLabel(rate) + " offsets per second. ") +
    headline + " " + note;
}

slider.addEventListener("input", () => select(slider.valueAsNumber));
chart.forEach((bar, i) => bar.addEventListener("click", () => select(i)));
previous.addEventListener("click", () => select(index - 1));
next.addEventListener("click", () => select(index + 1));
select(initial);
document.querySelector(".data-table").open = false;
replay.hidden = false;

})();
