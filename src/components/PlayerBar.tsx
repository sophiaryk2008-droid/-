import { useEffect, useRef, useState } from 'react';
import { PlayHandle, playScore } from '../audio/piano';
import { Score, VOICE_NAMES, VOICE_SHORT } from '../theory/pitch';
import { cn } from '../utils/cn';
import { Btn, Icon } from './ui';

export default function PlayerBar({ score, onColumn }: { score: Score; onColumn: (i: number | null) => void }) {
  const [mode, setMode] = useState<'all' | 0 | 1 | 2 | 3 | null>(null);
  const [bpm, setBpm] = useState(76);
  const handle = useRef<PlayHandle | null>(null);

  const stop = () => {
    handle.current?.stop();
    handle.current = null;
  };

  useEffect(() => stop, []);
  useEffect(() => {
    stop();
    setMode(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [score]);

  const play = (m: 'all' | 0 | 1 | 2 | 3) => {
    stop();
    setMode(m);
    const voices = [0, 1, 2, 3].map((v) => m === 'all' || m === v);
    handle.current = playScore(score, {
      bpm,
      voices,
      onColumn,
      onEnd: () => setMode(null),
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {mode === null ? (
        <Btn variant="primary" size="sm" onClick={() => play('all')}>
          <Icon name="play" className="h-4 w-4" /> Слушать всё
        </Btn>
      ) : (
        <Btn variant="soft" size="sm" onClick={stop}>
          <Icon name="stop" className="h-4 w-4" /> Стоп
        </Btn>
      )}
      <div className="flex gap-1">
        {[0, 1, 2, 3].map((v) => (
          <button
            key={v}
            title={`Только голос: ${VOICE_NAMES[v]}`}
            onClick={() => play(v as 0 | 1 | 2 | 3)}
            className={cn(
              'h-8 w-8 rounded-md border text-[13px] font-semibold',
              mode === v ? 'border-accent bg-accent-soft text-accent' : 'border-line text-muted hover:text-fg',
            )}
          >
            {VOICE_SHORT[v]}
          </button>
        ))}
      </div>
      <label className="ml-auto flex items-center gap-2 text-[12px] text-muted">
        ♩ = {bpm}
        <input type="range" min={40} max={160} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} className="w-24 accent-[var(--accent)]" />
      </label>
    </div>
  );
}
