/* Santa CTA scenes: every purchase button gets its own Santa scene, played once when the button
   comes fully into view. Turned off with ?cta=off or when the visitor prefers reduced motion. */
import * as ART from './santa-art.mjs';
import './santa-cta.css';

const ease = 'cubic-bezier(.2,.8,.2,1)';
const back = 'cubic-bezier(.34,1.56,.64,1)';
const fall = 'cubic-bezier(.5,0,.9,.45)';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const say = (vi, en) => (document.documentElement.lang === 'en' ? en : vi);
const rand = (a, b) => a + Math.random() * (b - a);

function go(el, frames, options = {}) {
  return el.animate(frames, { duration: 400, easing: ease, fill: 'both', ...options }).finished.catch(() => {});
}
function add(wrap, cls, html = '', style = {}) {
  const el = document.createElement('span');
  el.className = cls;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = html;
  Object.assign(el.style, style);
  wrap.append(el);
  return el;
}
function box(wrap, el) {
  const w = wrap.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  return { x: r.left - w.left, y: r.top - w.top, w: r.width, h: r.height, cx: r.left - w.left + r.width / 2, cy: r.top - w.top + r.height / 2 };
}

/* ── Particles ── */
function sparks(wrap, x, y, { count = 10, spread = 40, size = 14, cls = 'santa-spark', html = ART.STAR, drop = 12, duration = 1000 } = {}) {
  for (let i = 0; i < count; i++) {
    const s = add(wrap, cls, html, { left: `${x}px`, top: `${y}px`, width: `${size}px`, height: `${size}px` });
    const a = (Math.PI * 2 * i) / count + rand(0, .6);
    const d = spread * rand(.6, 1.2);
    const k = rand(.5, 1.2);
    go(s, [
      { transform: 'translate(-50%,-50%) scale(0) rotate(0deg)', opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(${k}) rotate(90deg)`, opacity: 1, offset: .55 },
      { transform: `translate(calc(-50% + ${Math.cos(a) * d * 1.2}px), calc(-50% + ${Math.sin(a) * d * 1.2 + drop}px)) scale(0) rotate(170deg)`, opacity: 0 },
    ], { duration: duration * rand(.85, 1.2), easing: 'ease-out' }).then(() => s.remove());
  }
}
function trail(wrap, x, y) {
  const size = `${rand(6, 12)}px`;
  const s = add(wrap, 'santa-spark santa-dust', ART.STAR, { left: `${x}px`, top: `${y}px`, width: size, height: size });
  go(s, [
    { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
    { transform: `translate(calc(-50% + ${rand(-8, 8)}px), calc(-50% + ${rand(10, 26)}px)) scale(0) rotate(120deg)`, opacity: 0 },
  ], { duration: rand(600, 1000), easing: 'ease-out' }).then(() => s.remove());
}
function ring(wrap, x, y, size = 40) {
  const r = add(wrap, 'santa-ring', '', { left: `${x}px`, top: `${y}px`, width: `${size}px`, height: `${size}px` });
  go(r, [{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(2.6)', opacity: 0 }], { duration: 700, easing: 'ease-out' }).then(() => r.remove());
}
function puff(wrap, x, y) {
  for (let i = 0; i < 12; i++) {
    const side = i % 2 ? 1 : -1;
    const size = `${rand(10, 22)}px`;
    const p = add(wrap, 'santa-puff', '', { left: `${x + side * rand(10, 50)}px`, top: `${y}px`, width: size, height: size });
    go(p, [
      { transform: 'translate(-50%,-50%) scale(.4)', opacity: .95 },
      { transform: `translate(calc(-50% + ${side * rand(30, 80)}px), calc(-50% - ${rand(6, 26)}px)) scale(1.4)`, opacity: 0 },
    ], { duration: rand(600, 900), easing: 'ease-out' }).then(() => p.remove());
  }
}
function confetti(wrap, x, y, count = 34) {
  const colours = ['#e4c68c', '#f8e1ac', '#b5202b', '#fbf6ec', '#2f6b4a', '#c79a4b'];
  for (let i = 0; i < count; i++) {
    const c = add(wrap, 'santa-confetti', '', { left: `${x}px`, top: `${y}px`, background: colours[i % colours.length] });
    const vx = rand(-140, 140);
    const up = rand(60, 140);
    go(c, [
      { transform: 'translate(-50%,-50%) rotate(0deg) scale(.6)', opacity: 1 },
      { transform: `translate(calc(-50% + ${vx * .5}px), calc(-50% - ${up}px)) rotate(${rand(180, 360)}deg) scale(1)`, opacity: 1, offset: .35, easing: 'ease-in' },
      { transform: `translate(calc(-50% + ${vx}px), calc(-50% + ${rand(60, 140)}px)) rotate(${rand(540, 900)}deg) scale(.9)`, opacity: 0 },
    ], { duration: rand(1300, 1900), easing: 'cubic-bezier(.2,.7,.4,1)' }).then(() => c.remove());
  }
}
function snowfall(wrap, duration = 2600, width = 320) {
  const W = wrap.offsetWidth;
  const end = performance.now() + duration;
  const timer = setInterval(() => {
    if (performance.now() > end) return clearInterval(timer);
    const size = `${rand(9, 16)}px`;
    const f = add(wrap, 'santa-flake', ART.SNOWFLAKE, { left: `${W / 2 + rand(-width / 2, width / 2)}px`, top: '-70px', width: size, height: size });
    go(f, [
      { transform: 'translate(-50%,0) rotate(0deg)', opacity: 0 },
      { transform: `translate(calc(-50% + ${rand(-12, 12)}px), 30px) rotate(90deg)`, opacity: 1, offset: .2 },
      { transform: `translate(calc(-50% + ${rand(-30, 30)}px), ${rand(110, 160)}px) rotate(240deg)`, opacity: 0 },
    ], { duration: rand(1800, 2600), easing: 'linear' }).then(() => f.remove());
  }, 70);
}
function sheen(wrap) {
  const s = add(wrap, 'santa-sheen', '<span></span>');
  go(s.firstChild, [{ transform: 'translateX(-160%) skewX(-18deg)' }, { transform: 'translateX(360%) skewX(-18deg)' }], { duration: 800, easing: 'ease-in-out' }).then(() => s.remove());
}
function bubble(wrap, text, x, y, align = 'center') {
  const b = add(wrap, `santa-bubble santa-bubble-${align}`, '', { left: `${x}px`, top: `${y}px` });
  b.textContent = text;
  const anchor = align === 'center' ? 50 : align === 'left' ? 12 : 88;
  const shift = `-${anchor}%`;
  const width = b.offsetWidth;
  const left = wrap.getBoundingClientRect().left + x - width * anchor / 100;
  const maxLeft = document.documentElement.clientWidth - width - 12;
  b.style.left = `${x + Math.max(12, Math.min(left, maxLeft)) - left}px`;
  go(b, [{ transform: `translate(${shift},-100%) translateY(8px) scale(.6)`, opacity: 0 }, { transform: `translate(${shift},-100%) scale(1)`, opacity: 1 }], { duration: 360, easing: back });
  return () => go(b, [{ transform: `translate(${shift},-100%) scale(1)`, opacity: 1 }, { transform: `translate(${shift},-100%) translateY(-6px) scale(.9)`, opacity: 0 }], { duration: 260 }).then(() => b.remove());
}
const squish = (btn, depth = 3) => btn.animate([{ translate: '0 0', scale: '1 1' }, { translate: `0 ${depth}px`, scale: '1.02 .94' }, { translate: '0 0', scale: '1 1' }], { duration: 320, easing: back });

/* Santa's head behind the button. side: left | right | center. */
function peekRig(wrap, { side = 'right', size = 88, extra = 0 } = {}) {
  const peek = add(wrap, `santa-peek santa-peek-${side}`, `<span class="santa-rig">${ART.HEAD}</span>`, { width: `${size + extra}px`, height: `${size + 40}px`, '--head': `${size}px` });
  peek.style.setProperty('--head', `${size}px`);
  const rig = peek.firstChild;
  const head = rig.querySelector('svg');
  const show = (d = 650) => go(rig, [{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }], { duration: d, easing: back });
  const hide = () => go(rig, [{ transform: 'translateY(0)' }, { transform: 'translateY(110%)' }], { duration: 480, easing: 'ease-in' }).then(() => peek.remove());
  const wink = () => go(head.querySelector('.santa-eye-wink'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.1)', offset: .25 }, { transform: 'scaleY(.1)', offset: .75 }, { transform: 'scaleY(1)' }], { duration: 620, fill: 'none' });
  const laugh = () => go(head.querySelector('.santa-mouth'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(2.8)' }, { transform: 'scaleY(1)' }, { transform: 'scaleY(2.8)' }, { transform: 'scaleY(1)' }], { duration: 900, fill: 'none' });
  const look = (x, d = 260) => go(head.querySelector('.santa-eyes'), [{ transform: `translateX(${x}px)` }], { duration: d });
  return { peek, rig, head, show, hide, wink, laugh, look };
}

/* ── Scenes ── */
const SCENES = {
  /* Header: a little Santa hat drops onto the button and stays. */
  hat(wrap, btn) {
    const hat = add(wrap, 'santa-hat', ART.HAT);
    return async () => {
      await go(hat, [
        { transform: 'translateY(-170px) rotate(-60deg)', opacity: 1, easing: fall },
        { transform: 'translateY(0) rotate(16deg) scale(1.15,.8)', offset: .55, easing: 'ease-out' },
        { transform: 'translateY(-12px) rotate(4deg) scale(.95,1.06)', offset: .72, easing: 'ease-in' },
        { transform: 'translateY(0) rotate(12deg) scale(1)', offset: .86 },
        { transform: 'translateY(0) rotate(10deg)', opacity: 1 },
      ], { duration: 1100 });
      squish(btn, 2);
      const b = box(wrap, hat);
      sparks(wrap, b.cx, b.y + b.h, { count: 8, spread: 26, size: 9 });
      hat.classList.add('is-on');
    };
  },

  /* Hero: fly in from the left, release the button, and settle beside it. */
  sleigh(wrap, btn) {
    function landing() {
      const vw = document.documentElement.clientWidth;
      const rect = wrap.getBoundingClientRect();
      const schedule = wrap.parentElement.querySelector('.hero-sched')?.getBoundingClientRect();
      const room = vw - rect.right;
      const beside = room >= 250;
      const width = beside ? Math.min(320, room - 6) : Math.max(150, Math.min(240, vw - 8 - rect.left - rect.width / 2));
      const height = width * 140 / 380;
      const left = beside ? rect.width - 6 : Math.min(rect.width / 2, vw - 8 - width - rect.left);
      const ground = beside ? (schedule?.top > rect.bottom ? schedule.top - rect.top + 1 : rect.height + 2) : 5;
      return { vw, rect, width, height, left, top: ground - height * .8 };
    }
    return async () => {
      const { vw, rect, width, height, left, top } = landing();
      const lift = height + 240;
      const stage = add(wrap, 'santa-stage', '', { left: `${-rect.left}px`, width: `${vw}px`, top: `${-lift}px`, height: `${lift + rect.height + 12}px` });
      const scene = add(stage, 'santa-sleigh is-flipped', ART.SLEIGH, { width: `${width}px`, height: `${height}px`, top: '0px' });
      const endX = rect.left + left;
      const endY = lift + top;
      const startX = -width - 40;
      const distance = endX - startX;
      const controlX1 = startX + distance * .45;
      const controlX2 = endX - Math.min(170, distance * .4);
      const frames = [];
      for (let step = 0; step <= 28; step++) {
        const t = step / 28;
        const u = 1 - t;
        const x = u**3 * startX + 3*u*u*t * controlX1 + 3*u*t*t * controlX2 + t**3 * endX;
        const y = endY - u**3 * 130 - 3*u*u*t * 215;
        const dx = 3*u*u * (controlX1 - startX) + 6*u*t * (controlX2 - controlX1) + 3*t*t * (endX - controlX2);
        const dy = -3*u*u * 85 + 6*u*t * 215;
        const tilt = Math.max(-12, Math.min(12, Math.atan2(dy, dx) * 180 / Math.PI * .7));
        frames.push({ transform: `translate(${x}px, ${y}px) rotate(${tilt}deg)`, offset: t });
      }
      wrap.classList.add('santa-armed-drop');
      const flight = scene.animate(frames, {
        duration: Math.max(2400, Math.min(3400, distance * 2.4)),
        easing: 'cubic-bezier(.3,.25,.35,1)', fill: 'both',
      });
      const dust = setInterval(() => {
        if (document.hidden || !btn.hasAttribute('data-motion-visible')) return;
        const b = box(stage, scene);
        trail(stage, b.x + b.w * .06, b.y + b.h * .74);
      }, 75);
      const releaseX = rect.left + rect.width / 2 - width / 2;
      await new Promise(resolve => {
        function checkRelease() {
          if (flight.playState === 'finished' || box(stage, scene).x >= releaseX) resolve();
          else requestAnimationFrame(checkRelease);
        }
        checkRelease();
      });
      wrap.classList.remove('santa-armed-drop');
      if (!btn.matches(':focus')) {
        btn.animate([
          { transform: 'translateY(-110px) rotate(8deg)', easing: fall },
          { transform: 'translateY(0) rotate(-3deg) scale(1.04,.9)', offset: .5, easing: 'ease-out' },
          { transform: 'translateY(-18px) rotate(1.5deg)', offset: .68, easing: 'ease-in' },
          { transform: 'translateY(0) scale(1.02,.96)', offset: .82, easing: 'ease-out' },
          { transform: 'translateY(-4px)', offset: .91, easing: 'ease-in' },
          { transform: 'none' },
        ], { duration: 1200 });
      }
      wait(600).then(() => sparks(wrap, rect.width / 2, rect.height / 2, { count: 10, spread: rect.width / 2, size: 11 }));
      await flight.finished;
      clearInterval(dust);
      function placeSleigh() {
        const { width, height, left, top } = landing();
        Object.assign(scene.style, { width: `${width}px`, height: `${height}px`, left: `${left}px`, top: `${top}px` });
      }
      wrap.append(scene);
      flight.cancel();
      placeSleigh();
      stage.remove();
      scene.classList.add('is-landed', 'is-greeting');
      squish(scene, 4);
      squish(btn, 2);
      puff(wrap, left + width * .4, top + height * .8);
      sparks(wrap, left + width * .35, top + height * .5, { count: 10, spread: 60, size: 11 });
      let resizeTimer;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(placeSleigh, 150);
      });
      go(scene.querySelector('.santa-mouth'), [
        { transform: 'scaleY(1)' }, { transform: 'scaleY(2.6)' }, { transform: 'scaleY(1)' },
        { transform: 'scaleY(2.6)' }, { transform: 'scaleY(1)' },
      ], { duration: 900, delay: 300, fill: 'none' });
      await wait(3000);
      scene.classList.remove('is-greeting');
    };
  },

  /* About: Santa winks, a star pops out of his eye and shoots into the arrow. */
  wink(wrap, btn) {
    const santa = peekRig(wrap, { side: 'left', size: 92 });
    return async () => {
      await santa.show();
      await santa.look(3);
      await wait(250);
      santa.wink();
      await wait(150);
      const hb = box(wrap, santa.head);
      const ex = hb.x + hb.w * 69 / 120;
      const ey = hb.y + hb.h * 67 / 120;
      const star = add(wrap, 'santa-star', ART.STAR, { left: `${ex}px`, top: `${ey}px` });
      await go(star, [{ transform: 'translate(-50%,-50%) scale(0) rotate(0deg)' }, { transform: 'translate(-50%,-50%) scale(1.7) rotate(90deg)' }], { duration: 380, easing: back });
      sparks(wrap, ex, ey, { count: 7, spread: 24, size: 8 });
      const ab = box(wrap, btn.querySelector('.arrow-icon'));
      const dx = ab.cx - ex;
      const dy = ab.cy - ey;
      const dust = setInterval(() => { const s = box(wrap, star); trail(wrap, s.cx, s.cy); }, 28);
      await go(star, [
        { transform: 'translate(-50%,-50%) scale(1.7) rotate(90deg)' },
        { transform: `translate(calc(-50% + ${dx * .45}px), calc(-50% + ${dy * .45 - 80}px)) scale(1.3) rotate(300deg)` },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.7) rotate(520deg)` },
      ], { duration: 760, easing: 'cubic-bezier(.45,0,.55,1)' });
      clearInterval(dust);
      star.remove();
      ring(wrap, ab.cx, ab.cy, 46);
      sparks(wrap, ab.cx, ab.cy, { count: 14, spread: 46, size: 13 });
      sheen(wrap);
      squish(btn);
      go(btn.querySelector('.arrow-icon'), [{ transform: 'scale(1)' }, { transform: 'scale(1.45) rotate(-12deg)' }, { transform: 'scale(1)' }], { duration: 520, easing: back, fill: 'none' });
      await santa.look(0);
      santa.laugh();
      const close = bubble(wrap, 'A Tale Of Two Christmases', hb.cx + 30, hb.y - 4, 'left');
      await wait(1700);
      close();
      await santa.hide();
    };
  },

  /* Story section: the arrow is missing until Santa reaches in and sets it in place. */
  arrow(wrap, btn) {
    wrap.classList.add('santa-armed-arrow');
    return async () => {
      const icon = btn.querySelector('.arrow-icon');
      const ib = box(wrap, icon);
      const arm = add(wrap, 'santa-arm-arrow', ART.ARM_ARROW, { left: `${ib.cx - 18}px`, top: `${ib.cy - 32}px` });
      await go(arm, [
        { transform: 'translate(300px,-110px) rotate(-14deg)' },
        { transform: 'translate(34px,-34px) rotate(-6deg)', offset: .72 },
        { transform: 'translate(0,-8px) rotate(0deg)' },
      ], { duration: 950 });
      await wait(180);
      await go(arm, [{ transform: 'translate(0,-8px)' }, { transform: 'translate(0,1px)' }], { duration: 150, easing: 'ease-in' });
      squish(btn, 4);
      wrap.classList.remove('santa-armed-arrow');
      arm.querySelector('.arm-disc').style.opacity = '0';
      go(icon, [{ transform: 'scale(.6)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 520, easing: back, fill: 'none' });
      ring(wrap, ib.cx, ib.cy, 42);
      sparks(wrap, ib.cx, ib.cy, { count: 10, spread: 38, size: 11 });
      sheen(wrap);
      const close = bubble(wrap, say('Chần chờ gì nữa ...', 'What are you waiting for ...'), ib.cx, ib.y - 18, 'right');
      await wait(280);
      await go(arm, [{ transform: 'translate(0,1px)' }, { transform: 'translate(12px,-16px) rotate(-8deg)' }, { transform: 'translate(8px,-10px) rotate(4deg)' }], { duration: 420 });
      await go(arm, [{ transform: 'translate(8px,-10px) rotate(4deg)' }, { transform: 'translate(320px,-90px) rotate(-16deg)' }], { duration: 620, easing: fall });
      arm.remove();
      await wait(600);
      close();
    };
  },

  /* Seat picker: Santa hops onto the button, sits, swings his legs and pats his seat. */
  sit(wrap, btn) {
    const santa = add(wrap, 'santa-sitter', ART.SANTA_SITTING);
    return async () => {
      const W = wrap.offsetWidth;
      santa.style.left = `${Math.max(0, W - 104)}px`;
      santa.style.top = `${-120 * 104 / 150 + 7}px`;
      await go(santa, [
        { transform: 'translate(190px,-140px) rotate(30deg)', opacity: 0 },
        { transform: 'translate(170px,-170px) rotate(24deg)', opacity: 1, offset: .12 },
        { transform: 'translate(80px,-220px) rotate(8deg)', offset: .5 },
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
      ], { duration: 950, easing: 'cubic-bezier(.35,.4,.45,1)' });
      go(santa, [{ transform: 'scale(1.1,.86)', opacity: 1 }, { transform: 'scale(1)', opacity: 1 }], { duration: 360, easing: back });
      squish(btn, 5);
      puff(wrap, santa.offsetLeft + 52, 4);
      santa.classList.add('is-swinging');
      await wait(420);
      const close = bubble(wrap, say('Hãy chọn bất cứ vị trí nào bạn thích nhé!', 'Pick any seat you like!'), santa.offsetLeft + 8, -96, 'right');
      const arm = santa.querySelector('.arm-pat');
      for (let i = 0; i < 2; i++) {
        await go(arm, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-28deg)' }, { transform: 'rotate(10deg)' }, { transform: 'rotate(0deg)' }], { duration: 460, fill: 'none' });
        squish(btn, 2);
        sparks(wrap, santa.offsetLeft + 94, 10, { count: 6, spread: 22, size: 9 });
      }
      await wait(900);
      close();
      santa.classList.remove('is-swinging');
      await go(santa, [
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        { transform: 'translate(0,6px) scale(1.06,.9)', opacity: 1, offset: .15 },
        { transform: 'translate(90px,-170px) rotate(-12deg)', opacity: 1, offset: .6 },
        { transform: 'translate(210px,-60px) rotate(-28deg)', opacity: 0 },
      ], { duration: 900, easing: 'cubic-bezier(.3,.5,.5,1)' });
      santa.remove();
    };
  },

  /* Programme: Santa peeks over the edge, grabs it with both hands and knocks three times. */
  peek(wrap, btn) {
    const santa = peekRig(wrap, { side: 'right', size: 88 });
    const handL = add(wrap, 'santa-hand santa-hand-l', ART.MITTEN);
    const handR = add(wrap, 'santa-hand santa-hand-r', ART.MITTEN);
    return async () => {
      await santa.show();
      await Promise.all([handL, handR].map((h, i) => go(h, [{ transform: 'translateY(16px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 280, delay: i * 70, easing: back })));
      await santa.look(-4); await wait(300);
      await santa.look(4); await wait(300);
      await santa.look(0, 180);
      for (let i = 0; i < 2; i++) {
        await go(handR, [{ transform: 'translateY(0) rotate(0deg)', opacity: 1 }, { transform: 'translateY(-4px) rotate(-7deg)', opacity: 1 }], { duration: 170 });
        await go(handR, [{ transform: 'translateY(-4px) rotate(-7deg)', opacity: 1 }, { transform: 'translateY(1px) rotate(2deg)', opacity: 1 }], { duration: 100, easing: 'ease-in' });
        squish(btn, 3);
        const b = box(wrap, handR);
        sparks(wrap, b.cx, b.y + b.h - 4, { count: 6, size: 10, spread: 26 });
        ring(wrap, b.cx, b.y + b.h - 6, 24);
        await wait(110);
      }
      go(handR, [{ transform: 'translateY(0) rotate(0deg)', opacity: 1 }], { duration: 200 });
      sheen(wrap);
      santa.laugh(); santa.wink();
      const hb = box(wrap, santa.head);
      const close = bubble(wrap, say('Chúng ta đón Giáng sinh cùng nhau nhé!', 'Let’s celebrate Christmas together'), hb.x - 4, hb.y + 6, 'right');
      await wait(1800);
      close();
      await Promise.all([handL, handR].map((h) => go(h, [{ transform: 'translateY(16px)', opacity: 0 }], { duration: 220 })));
      handL.remove();
      handR.remove();
      await santa.hide();
    };
  },

  /* Memories: Santa pops up with a camera, flash! and a polaroid flutters away. */
  camera(wrap) {
    const santa = peekRig(wrap, { side: 'center', size: 88, extra: 34 });
    const cam = document.createElement('span');
    cam.className = 'santa-camera';
    cam.innerHTML = ART.CAMERA;
    santa.rig.append(cam);
    return async () => {
      await santa.show(700);
      await go(cam, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-5deg)' }, { transform: 'rotate(4deg)' }, { transform: 'rotate(0deg)' }], { duration: 700, fill: 'none' });
      const cb = box(wrap, cam);
      const close = bubble(wrap, say('Cười lên nào....', 'Say cheese!'), cb.cx, cb.y - 8);
      await wait(900);
      close();
      const fx = cb.x + cb.w * 72 / 96;
      const fy = cb.y + cb.h * 10 / 70;
      const flash = add(wrap, 'santa-flash', '', { left: `${fx}px`, top: `${fy}px` });
      go(flash, [{ transform: 'translate(-50%,-50%) scale(0)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(14)', opacity: .9, offset: .25 }, { transform: 'translate(-50%,-50%) scale(18)', opacity: 0 }], { duration: 700, easing: 'ease-out' }).then(() => flash.remove());
      sparks(wrap, fx, fy, { count: 12, spread: 50, size: 12 });
      sheen(wrap);
      await wait(260);
      const pol = add(wrap, 'santa-polaroid', ART.POLAROID, { left: `${cb.cx}px`, top: `${cb.y + 6}px` });
      go(pol, [
        { transform: 'translate(-50%,0) scale(.5) rotate(0deg)', opacity: 0 },
        { transform: 'translate(-50%,-70px) scale(1) rotate(-12deg)', opacity: 1, offset: .25 },
        { transform: 'translate(calc(-50% + 70px),-40px) rotate(14deg)', opacity: 1, offset: .55 },
        { transform: 'translate(calc(-50% + 120px),20px) rotate(-6deg)', opacity: 1, offset: .82 },
        { transform: 'translate(calc(-50% + 150px),60px) rotate(18deg)', opacity: 0 },
      ], { duration: 2200, easing: 'ease-in-out' }).then(() => pol.remove());
      const closeReveal = bubble(wrap, say('Tada!', 'Ta-da!'), cb.cx, cb.y - 8);
      await wait(500);
      await go(cam, [{ transform: 'translateY(0)' }, { transform: 'translateY(60px)' }], { duration: 420 });
      santa.wink(); santa.laugh();
      await wait(1100);
      await closeReveal();
      await santa.hide();
    };
  },

  /* Venue: the button arrives gift-wrapped; Santa pulls the bow and the wrapping bursts open. */
  gift(wrap, btn) {
    const giftbox = add(wrap, 'santa-gift', `<span class="gift-half gift-half-l"></span><span class="gift-half gift-half-r"></span><span class="gift-ribbon"></span><span class="gift-bow">${ART.BOW}</span>`);
    return async () => {
      const W = wrap.offsetWidth;
      const bow = giftbox.querySelector('.gift-bow');
      const bb = box(wrap, bow);
      const arm = add(wrap, 'santa-arm-down', ART.ARM_DOWN, { left: `${bb.cx - 30}px`, top: `${bb.cy - 210}px`, transform: 'translateY(-240px)', opacity: '0' });
      await go(giftbox, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-2.5deg)' }, { transform: 'rotate(2.5deg)' }, { transform: 'rotate(0deg)' }], { duration: 500, fill: 'none' });
      await go(arm, [{ transform: 'translateY(-240px)', opacity: 0 }, { transform: 'translateY(-200px)', opacity: 1, offset: .15 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 800, easing: back });
      await wait(150);
      for (let i = 0; i < 2; i++) {
        await Promise.all([
          go(arm, [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-12px)', opacity: 1 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 260 }),
          go(bow, [{ transform: 'translateX(-50%) translateY(0)' }, { transform: 'translateX(-50%) translateY(-12px) scale(1.1,.9)' }, { transform: 'translateX(-50%) translateY(0)' }], { duration: 260, fill: 'none' }),
          go(giftbox, [{ transform: 'translateY(0)' }, { transform: 'translateY(-4px)' }, { transform: 'translateY(0)' }], { duration: 260, fill: 'none' }),
        ]);
      }
      go(arm, [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-300px)', opacity: 0 }], { duration: 560, easing: fall });
      go(bow, [{ transform: 'translateX(-50%) translateY(0)', opacity: 1 }, { transform: 'translateX(-50%) translateY(-300px) rotate(-20deg)', opacity: 0 }], { duration: 560, easing: fall });
      await wait(120);
      const [l, r] = giftbox.querySelectorAll('.gift-half');
      go(l, [{ transform: 'none', opacity: 1 }, { transform: 'translate(-70px,90px) rotate(-28deg)', opacity: 0 }], { duration: 800, easing: fall });
      go(r, [{ transform: 'none', opacity: 1 }, { transform: 'translate(70px,90px) rotate(28deg)', opacity: 0 }], { duration: 800, easing: fall });
      go(giftbox.querySelector('.gift-ribbon'), [{ transform: 'translateX(-50%)', opacity: 1 }, { transform: 'translateX(-50%) translateY(110px) rotate(24deg)', opacity: 0 }], { duration: 800, easing: fall });
      confetti(wrap, W / 2, wrap.offsetHeight / 2);
      sparks(wrap, W / 2, wrap.offsetHeight / 2, { count: 14, spread: W / 2, size: 13 });
      ring(wrap, W / 2, wrap.offsetHeight / 2, 60);
      btn.animate([{ scale: .9 }, { scale: 1.08 }, { scale: 1 }], { duration: 600, easing: back });
      sheen(wrap);
      await wait(900);
      giftbox.remove();
      arm.remove();
    };
  },

  /* Final call: Santa rings a golden bell, snow falls and the button pulses with every ring. */
  bell(wrap, btn) {
    const santa = peekRig(wrap, { side: 'left', size: 88, extra: 70 });
    const bell = document.createElement('span');
    bell.className = 'santa-bell';
    bell.innerHTML = ART.BELL;
    santa.rig.append(bell);
    return async () => {
      bell.style.bottom = `${wrap.offsetHeight / 2 + 4}px`;
      await santa.show(700);
      await wait(150);
      snowfall(wrap, 2800, Math.max(260, wrap.offsetWidth + 120));
      const hb = box(wrap, bell);
      const close = bubble(wrap, say('Leng keng... Leng keng....', 'Jingle .... Jingle....'), hb.cx + 24, hb.y - 4, 'left');
      for (let i = 0; i < 4; i++) {
        await go(bell, [{ transform: 'rotate(0deg)' }, { transform: `rotate(${i % 2 ? -26 : 26}deg)` }, { transform: 'rotate(0deg)' }], { duration: 280, easing: 'ease-in-out', fill: 'none' });
        const b = box(wrap, bell);
        ring(wrap, b.cx, b.y + b.h * .6, 34);
        sparks(wrap, b.cx, b.y + b.h * .8, { count: 5, spread: 24, size: 9 });
        btn.animate([{ scale: 1 }, { scale: 1.045 }, { scale: 1 }], { duration: 280, easing: back });
      }
      await close();
      const closeBooking = bubble(wrap, say('Đặt ngay chờ chi', 'Book now!'), hb.cx + 24, hb.y - 4, 'left');
      sheen(wrap);
      santa.wink(); santa.laugh();
      await wait(1500);
      await closeBooking();
      await santa.hide();
    };
  },
};

/* Which scene plays on which button. */
const PLAN = [
  ['.hdr-cta .purchase-cta', 'hat'],
  ['.m-buy .purchase-cta', 'hat'],
  ['.hero-cta .purchase-cta', 'sleigh'],
  ['.about-cta .purchase-cta', 'wink'],
  ['#su-kien .section-booking .purchase-cta', 'arrow'],
  ['.tk-cta', 'sit'],
  ['#lich-dien .section-booking .purchase-cta', 'peek'],
  ['#khoanh-khac .section-booking .purchase-cta', 'camera'],
  ['.venue-actions .purchase-cta', 'gift'],
  ['.final-cta .purchase-cta', 'bell'],
];

export function initSantaCta() {
  if (new URLSearchParams(location.search).get('cta') === 'off') return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.dataset.santaCta = '';
  const players = new Map();
  const timers = new Map();
  function playVisibleScenes(entries, observer) {
    for (const entry of entries) {
      const wrap = entry.target;
      clearTimeout(timers.get(wrap));
      timers.delete(wrap);
      if (!entry.isIntersecting || entry.intersectionRatio < .95) continue;
      timers.set(wrap, setTimeout(() => {
        timers.delete(wrap);
        if (document.hidden) return;
        observer.unobserve(wrap);
        const { name, button } = players.get(wrap);
        players.delete(wrap);
        SCENES[name](wrap, button)();
      }, 300));
    }
  }
  const seen = new IntersectionObserver(playVisibleScenes, { threshold: .95, rootMargin: '0px 0px -10% 0px' });
  const heroSeen = new IntersectionObserver(playVisibleScenes, { threshold: .95 });
  for (const [selector, name] of PLAN) {
    for (const button of document.querySelectorAll(selector)) {
      if (button.parentElement.matches('.santa-cta')) continue;
      const wrap = document.createElement('span');
      wrap.className = `santa-cta santa-cta-${name}`;
      button.before(wrap);
      wrap.append(button);
      const observer = name === 'sleigh' ? heroSeen : seen;
      players.set(wrap, { name, button, observer });
      observer.observe(wrap);
      button.addEventListener('click', (e) => {
        const w = wrap.getBoundingClientRect();
        sparks(wrap, (e.clientX || w.left + w.width / 2) - w.left, (e.clientY || w.top + w.height / 2) - w.top, { count: 12, spread: 44 });
      });
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    for (const [wrap, { observer }] of players) {
      observer.unobserve(wrap);
      observer.observe(wrap);
    }
  });
}
