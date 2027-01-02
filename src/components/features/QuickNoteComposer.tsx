'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent, type PointerEvent } from 'react';
import { useTheme } from '../ThemeProvider';
import { playSound } from '../../lib/sound';

const CARD_WIDTH = 900;
const CARD_HEIGHT = 600;
const MAX_NOTE_LENGTH = 280;
const MAX_SENDER_LENGTH = 40;
const INKS = [
  { name: 'Cloud', color: '#f7f5f2' },
  { name: 'Charcoal', color: '#17141c' },
  { name: 'Amethyst', color: '#b77aff' },
  { name: 'Peony', color: '#f05b91' },
  { name: 'Lagoon', color: '#43c6ac' },
  { name: 'Periwinkle', color: '#4c9eff' },
  { name: 'Marigold', color: '#f3ae4c' },
];
const STICKERS = ['♡', '✦', '★', ':)', '{ }', '</>'];
const PAPER_CHOICES: { id: Exclude<PaperChoice, 'auto'>; label: string }[] = [
  { id: 'light', label: 'Ivory paper' },
  { id: 'dark', label: 'Midnight paper' },
  { id: 'lavender', label: 'Lavender paper' },
  { id: 'rose', label: 'Blush paper' },
  { id: 'mint', label: 'Mint paper' },
  { id: 'sky', label: 'Sky paper' },
  { id: 'butter', label: 'Butter paper' },
];

const PAPERS = {
  light: { color: '#fbf8f1', ink: '#211d29', dots: 'rgba(33,29,41,.10)' },
  dark: { color: '#08080b', ink: '#ffffff', dots: 'rgba(255,255,255,.12)' },
  lavender: { color: '#eee4ff', ink: '#282039', dots: 'rgba(40,32,57,.10)' },
  rose: { color: '#fce4ec', ink: '#38202b', dots: 'rgba(56,32,43,.10)' },
  mint: { color: '#ddf5e8', ink: '#183428', dots: 'rgba(24,52,40,.10)' },
  sky: { color: '#dff1ff', ink: '#192c40', dots: 'rgba(25,44,64,.10)' },
  butter: { color: '#fff0c2', ink: '#3a2c0e', dots: 'rgba(58,44,14,.10)' },
} as const;

type PaperChoice = 'auto' | keyof typeof PAPERS;
type Tool = 'pen' | 'eraser' | 'sticker';

interface Stroke {
  kind: 'stroke';
  color: string;
  size: number;
  erase: boolean;
  points: [number, number][];
}

interface Sticker {
  kind: 'sticker';
  color: string;
  text: string;
  x: number;
  y: number;
}

type Mark = Stroke | Sticker;

function wrapText(context: CanvasRenderingContext2D, value: string, width: number) {
  const lines: string[] = [];
  for (const paragraph of value.split(/\r?\n/)) {
    let line = '';
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const pieces: string[] = [];
      let piece = '';
      for (const character of Array.from(word)) {
        const candidate = piece + character;
        if (piece && context.measureText(candidate).width > width) {
          pieces.push(piece);
          piece = character;
        } else {
          piece = candidate;
        }
      }
      if (piece) pieces.push(piece);

      pieces.forEach((part, index) => {
        const next = line ? `${line} ${part}` : part;
        if (line && context.measureText(next).width > width) {
          lines.push(line);
          line = part;
        } else {
          line = next;
        }
        if (index < pieces.length - 1) {
          lines.push(line);
          line = '';
        }
      });
    }
    if (line) lines.push(line);
  }
  return lines.slice(0, 6);
}

function paperForColor(color: string) {
  const value = Number.parseInt(color.slice(1), 16);
  const red = (value >> 16) & 255;
  const green = (value >> 8) & 255;
  const blue = value & 255;
  const linearize = (channel: number) => {
    const normalized = channel / 255;
    return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
  };
  const luminance = linearize(red) * 0.2126 + linearize(green) * 0.7152 + linearize(blue) * 0.0722;
  const darkInk = (luminance + 0.05) / 0.05;
  const lightInk = 1.05 / (luminance + 0.05);
  const isLight = darkInk >= lightInk;
  return {
    color,
    ink: isLight ? '#17141c' : '#f7f5f2',
    dots: isLight ? 'rgba(23,20,28,.10)' : 'rgba(247,245,242,.12)',
  };
}

export default function QuickNoteComposer({ initialPaper = 'light' }: { initialPaper?: Exclude<PaperChoice, 'auto'> }) {
  const { theme } = useTheme();
  const [mode, setMode] = useState<'write' | 'doodle'>('doodle');
  const [paperChoice, setPaperChoice] = useState<PaperChoice>(initialPaper);
  const [customPaper, setCustomPaper] = useState<string | null>(null);
  const [ink, setInk] = useState<string | null>(null);
  const [size, setSize] = useState(7);
  const [tool, setTool] = useState<Tool>('pen');
  const [sticker, setSticker] = useState(STICKERS[0]);
  const [marks, setMarks] = useState<Mark[]>([]);
  const [note, setNote] = useState('');
  const [sender, setSender] = useState('');
  const [consentPublic, setConsentPublic] = useState(false);
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef<HTMLCanvasElement | null>(null);
  const activeStrokeRef = useRef<Stroke | null>(null);

  const selectedPaper = customPaper
    ? paperForColor(customPaper)
    : paperChoice === 'auto'
      ? theme === 'dark'
        ? PAPERS.dark
        : PAPERS.light
      : PAPERS[paperChoice];
  const activeInk = ink ?? selectedPaper.ink;
  const activePaperChoice = paperChoice === 'auto' ? (theme === 'dark' ? 'dark' : 'light') : paperChoice;

  const paintCard = useCallback(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const layer = layerRef.current ?? document.createElement('canvas');
    layerRef.current = layer;
    layer.width = CARD_WIDTH;
    layer.height = CARD_HEIGHT;
    const layerContext = layer.getContext('2d');
    if (!layerContext) return;
    layerContext.clearRect(0, 0, CARD_WIDTH, CARD_HEIGHT);
    const portfolioFont = getComputedStyle(document.body).fontFamily || 'sans-serif';

    for (const mark of marks) {
      if (mark.kind === 'sticker') {
        layerContext.globalCompositeOperation = 'source-over';
        layerContext.fillStyle = mark.color;
        layerContext.textAlign = 'center';
        layerContext.textBaseline = 'middle';
        layerContext.font = `700 ${mark.text.length > 1 ? 56 : 84}px ${portfolioFont}`;
        layerContext.fillText(mark.text, mark.x, mark.y);
        continue;
      }

      layerContext.globalCompositeOperation = mark.erase ? 'destination-out' : 'source-over';
      layerContext.strokeStyle = mark.color;
      layerContext.lineWidth = mark.size;
      layerContext.lineCap = 'round';
      layerContext.lineJoin = 'round';
      layerContext.beginPath();
      mark.points.forEach(([x, y], index) => {
        if (index === 0) layerContext.moveTo(x, y);
        else layerContext.lineTo(x, y);
      });
      if (mark.points.length === 1) {
        layerContext.lineTo(mark.points[0][0] + 0.1, mark.points[0][1]);
      }
      layerContext.stroke();
    }

    context.clearRect(0, 0, CARD_WIDTH, CARD_HEIGHT);
    context.fillStyle = selectedPaper.color;
    context.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);
    context.fillStyle = selectedPaper.dots;
    for (let y = 30; y < CARD_HEIGHT; y += 30) {
      for (let x = 30; x < CARD_WIDTH; x += 30) {
        context.beginPath();
        context.arc(x, y, 1.5, 0, Math.PI * 2);
        context.fill();
      }
    }

    context.fillStyle = selectedPaper.ink;
    context.globalAlpha = 0.6;
    context.textAlign = 'left';
    context.textBaseline = 'alphabetic';
    context.font = `500 24px ${portfolioFont}`;
    context.fillText('to: janvi  ♡', 48, 62);
    context.globalAlpha = 1;

    if (note.trim()) {
      const fontSize = note.length > 180 ? 38 : note.length > 90 ? 46 : 56;
      context.font = `500 ${fontSize}px ${portfolioFont}`;
      const lines = wrapText(context, note.trim(), CARD_WIDTH - 112);
      const lineHeight = fontSize * 1.25;
      lines.forEach((line, index) => context.fillText(line, 56, 150 + index * lineHeight));
    }

    context.drawImage(layer, 0, 0);
    if (sender.trim()) {
      context.textAlign = 'right';
      context.font = `600 34px ${portfolioFont}`;
      context.fillText(`— ${sender.trim()}`, CARD_WIDTH - 48, CARD_HEIGHT - 38);
    }
  }, [marks, note, selectedPaper, sender]);

  useEffect(() => {
    paintCard();
  }, [paintCard]);

  const positionFromEvent = (event: PointerEvent<HTMLCanvasElement>): [number, number] => {
    const bounds = event.currentTarget.getBoundingClientRect();
    return [
      ((event.clientX - bounds.left) / bounds.width) * CARD_WIDTH,
      ((event.clientY - bounds.top) / bounds.height) * CARD_HEIGHT,
    ];
  };

  const handlePointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (mode !== 'doodle' || status === 'sending' || status === 'sent') return;
    const [x, y] = positionFromEvent(event);
    if (tool === 'sticker') {
      setMarks((current) => [...current, { kind: 'sticker', color: activeInk, text: sticker, x, y }]);
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    const stroke: Stroke = {
      kind: 'stroke',
      color: activeInk,
      size,
      erase: tool === 'eraser',
      points: [[x, y]],
    };
    activeStrokeRef.current = stroke;
    setMarks((current) => [...current, stroke]);
  };

  const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    const stroke = activeStrokeRef.current;
    if (!stroke) return;
    stroke.points.push(positionFromEvent(event));
    setMarks((current) => [
      ...current.slice(0, -1),
      { ...stroke, points: [...stroke.points] },
    ]);
  };

  const stopDrawing = () => {
    activeStrokeRef.current = null;
  };

  const resetCard = () => {
    activeStrokeRef.current = null;
    setMarks([]);
    setNote('');
    setSender('');
    setConsentPublic(false);
    setStatus('idle');
    setErrorMessage('');
  };

  const sendNote = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending' || (!marks.length && !note.trim())) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    setStatus('sending');
    setErrorMessage('');

    try {
      const image = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!image) throw new Error('Your note image could not be prepared. Please try again.');

      const payload = new FormData();
      payload.append('card', image, 'quick-note.png');
      payload.append('from', sender.trim());
      payload.append('message', note.trim());
      payload.append('consentPublic', String(consentPublic));
      payload.append('website', website);

      const response = await fetch('/api/quick-note', { method: 'POST', body: payload });
      const result = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error || 'Your note could not be sent. Please try again.');
      }

      setStatus('sent');
      void playSound('chime');
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error instanceof Error ? error.message : 'Your note could not be sent. Please try again.'
      );
    }
  };

  const isEmpty = marks.length === 0 && !note.trim();
  const controlClass = (active: boolean) =>
    `rounded-full border px-3 py-2 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--c1)] ${
      active
        ? 'border-ink bg-ink text-paper'
        : 'border-ink/15 text-ink/60 hover:border-ink/40 hover:text-ink'
    }`;

  return (
    <section id="quick-note-composer" className="relative py-1">
      <div className="shell">
        <form
          onSubmit={sendNote}
          className="quick-note-card quick-note-composer-layout min-w-0 rounded-xl border border-ink/10 bg-paper-soft p-4 shadow-[var(--shadow-card)] sm:p-5"
        >
          <div className="quick-note-tools">
            <div className="quick-note-tools-intro">
              <h2 className="display-lg">Send a note.</h2>
              <p className="mt-2 text-[13px] leading-[1.55] text-ink/60">
                Write a few words or doodle on a little postcard.
              </p>
            </div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2" role="group" aria-label="Note creation mode">
                <button type="button" className={controlClass(mode === 'write')} aria-pressed={mode === 'write'} onClick={() => setMode('write')}>
                  Write
                </button>
                <button type="button" className={controlClass(mode === 'doodle')} aria-pressed={mode === 'doodle'} onClick={() => setMode('doodle')}>
                  Doodle
                </button>
              </div>
            </div>

            {mode === 'write' ? (
              <label className="mt-4 block">
                <span className="micro-sm mb-2 block text-ink/50">Your note</span>
                <textarea
                  value={note}
                  maxLength={MAX_NOTE_LENGTH}
                  rows={3}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Type something kind…"
                  className="w-full resize-y rounded-lg border border-ink/15 bg-transparent px-3 py-2 text-sm leading-relaxed text-ink placeholder:text-ink/35 focus:border-ink/50 focus:outline-none"
                  disabled={status === 'sending' || status === 'sent'}
                />
                <span className="mt-1 block text-right text-xs text-ink/40">
                  {note.length}/{MAX_NOTE_LENGTH}
                </span>
              </label>
            ) : (
              <div className="mt-4 grid gap-4">
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Drawing tools">
                  {(['pen', 'eraser', 'sticker'] as const).map((nextTool) => (
                    <button
                      key={nextTool}
                      type="button"
                      className={controlClass(tool === nextTool)}
                      aria-pressed={tool === nextTool}
                      onClick={() => setTool(nextTool)}
                      disabled={status === 'sending' || status === 'sent'}
                    >
                      {nextTool === 'eraser' ? 'Erase' : nextTool === 'sticker' ? 'Sticker' : 'Pen'}
                    </button>
                  ))}
                  {tool === 'pen' &&
                    [3, 7, 14].map((lineSize) => (
                      <button
                        key={lineSize}
                        type="button"
                        className={controlClass(size === lineSize)}
                        aria-label={`Pen size ${lineSize}`}
                        aria-pressed={size === lineSize}
                        onClick={() => setSize(lineSize)}
                        disabled={status === 'sending' || status === 'sent'}
                      >
                        {lineSize}
                      </button>
                    ))}
                  {tool === 'sticker' &&
                    STICKERS.map((nextSticker) => (
                      <button
                        key={nextSticker}
                        type="button"
                        className={controlClass(sticker === nextSticker)}
                        aria-label={`Choose sticker ${nextSticker}`}
                        aria-pressed={sticker === nextSticker}
                        onClick={() => setSticker(nextSticker)}
                        disabled={status === 'sending' || status === 'sent'}
                      >
                        {nextSticker}
                      </button>
                    ))}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Pen color">
                    <span className="micro-sm mr-1 text-ink/50">Ink</span>
                    {INKS.map(({ name, color }) => (
                      <button
                        key={color}
                        type="button"
                        aria-label={`Use ${name} ink`}
                        aria-pressed={activeInk === color}
                        onClick={() => setInk(color)}
                        disabled={status === 'sending' || status === 'sent'}
                        className={`quick-note-swatch h-7 w-7 rounded-full border border-ink/20 ${activeInk === color ? 'ring-2 ring-ink ring-offset-2 ring-offset-paper' : ''}`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                    <label className="quick-note-color-picker" title="Choose a custom ink color">
                      <input
                        type="color"
                        value={activeInk}
                        aria-label="Choose a custom ink color"
                        onChange={(event) => setInk(event.target.value)}
                        disabled={status === 'sending' || status === 'sent'}
                      />
                      <span aria-hidden="true" style={{ backgroundColor: activeInk }}>+</span>
                    </label>
                  </div>
                  <button
                    type="button"
                    className="ml-auto text-xs text-ink/50 underline-offset-4 hover:text-ink hover:underline"
                    onClick={() => setMarks((current) => current.slice(0, -1))}
                    disabled={!marks.length || status === 'sending' || status === 'sent'}
                  >
                    Undo
                  </button>
                </div>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-3" role="group" aria-label="Paper color">
              <span className="micro-sm text-ink/50">Paper</span>
              {PAPER_CHOICES.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  aria-label={choice.label}
                  aria-pressed={!customPaper && activePaperChoice === choice.id}
                  onClick={() => {
                    setCustomPaper(null);
                    setPaperChoice(choice.id);
                  }}
                  disabled={status === 'sending' || status === 'sent'}
                  className={`quick-note-swatch h-7 w-7 rounded-full border border-ink/20 ${!customPaper && activePaperChoice === choice.id ? 'ring-2 ring-ink ring-offset-2 ring-offset-paper' : ''}`}
                  style={{ backgroundColor: PAPERS[choice.id].color }}
                />
              ))}
              <label className="quick-note-color-picker" title="Choose a custom paper color">
                <input
                  type="color"
                  value={customPaper ?? selectedPaper.color}
                  aria-label="Choose a custom paper color"
                  onChange={(event) => setCustomPaper(event.target.value)}
                  disabled={status === 'sending' || status === 'sent'}
                />
                <span aria-hidden="true" style={{ backgroundColor: customPaper ?? selectedPaper.color }}>+</span>
              </label>
            </div>

            <div className="mt-4 grid gap-2">
              <label className="micro-sm text-ink/50" htmlFor="quick-note-sender">Your name (optional)</label>
              <input
                id="quick-note-sender"
                value={sender}
                maxLength={MAX_SENDER_LENGTH}
                onChange={(event) => setSender(event.target.value)}
                placeholder="How should I address you?"
                className="w-full rounded-lg border border-ink/15 bg-transparent px-3 py-2 text-sm text-ink placeholder:text-ink/35 focus:border-ink/50 focus:outline-none"
                disabled={status === 'sending' || status === 'sent'}
              />
            </div>

            <label className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink/60">
              <input
                type="checkbox"
                checked={consentPublic}
                onChange={(event) => setConsentPublic(event.target.checked)}
                disabled={status === 'sending' || status === 'sent'}
                className="mt-0.5 accent-[var(--c1)]"
              />
              <span>May I share this note in the public collection?</span>
            </label>

            <label aria-hidden="true" className="quick-note-honeypot">
              Leave this field empty
              <input
                name="website"
                value={website}
                tabIndex={-1}
                autoComplete="off"
                onChange={(event) => setWebsite(event.target.value)}
              />
            </label>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4">
              <p aria-live="polite" className="min-h-5 text-xs text-ink/55">
                {status === 'sent'
                  ? 'Sent. Thank you for the note.'
                  : status === 'sending'
                    ? 'Sending your postcard…'
                    : status === 'error'
                      ? errorMessage
                      : ''}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={resetCard}
                  className="rounded-full border border-ink/15 px-4 py-2 text-xs text-ink/60 transition-colors hover:border-ink/40 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--c1)]"
                >
                  Clear
                </button>
                <button
                  type="submit"
                  disabled={isEmpty || status === 'sending' || status === 'sent'}
                  className="rounded-full bg-ink px-4 py-2 text-xs font-medium text-paper transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--c1)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent' : 'Send it'}
                </button>
              </div>
            </div>
          </div>
          <div className="quick-note-preview overflow-hidden rounded-lg border border-ink/10 bg-paper">
            <canvas
              ref={canvasRef}
              width={CARD_WIDTH}
              height={CARD_HEIGHT}
              aria-label="Preview of your postcard"
              aria-describedby="quick-note-canvas-help"
              className={`block aspect-[3/2] w-full ${mode === 'doodle' ? 'touch-none cursor-crosshair' : ''}`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={stopDrawing}
              onPointerCancel={stopDrawing}
            />
            <p id="quick-note-canvas-help" className="sr-only">
              The postcard preview updates as you write or doodle. Use Write for keyboard input.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
