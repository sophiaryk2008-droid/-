import { Issue } from '../theory/validator';
import { cn } from '../utils/cn';
import { Icon } from './ui';

export default function IssueList({ issues, focusId, onFocus, okText }: { issues: Issue[]; focusId: number | null; onFocus: (i: Issue) => void; okText?: string }) {
  const errors = issues.filter((i) => i.severity === 'error').length;
  const warns = issues.filter((i) => i.severity === 'warn').length;
  if (issues.length === 0) {
    return (
      <div className="flex items-center gap-2 rounded-lg bg-accent-soft px-3 py-2.5 text-sm text-ok">
        <Icon name="check" /> {okText ?? 'Нарушений правил не найдено.'}
      </div>
    );
  }
  return (
    <div>
      <div className="mb-2 flex flex-wrap gap-3 text-[13px] text-muted">
        <span className={errors ? 'text-danger' : ''}>Ошибок: {errors}</span>
        <span className={warns ? 'text-warn' : ''}>Замечаний: {warns}</span>
        <span>Справка: {issues.length - errors - warns}</span>
      </div>
      <ul className="space-y-1.5">
        {issues.map((i) => (
          <li key={i.id}>
            <button
              onClick={() => onFocus(i)}
              className={cn(
                'flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-[13px] leading-snug transition-colors',
                focusId === i.id ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:bg-subtle',
              )}
            >
              <Icon
                name={i.severity === 'info' ? 'info' : 'alert'}
                className={cn('mt-0.5 h-4 w-4 shrink-0', i.severity === 'error' ? 'text-danger' : i.severity === 'warn' ? 'text-warn' : 'text-muted')}
              />
              <span>
                <span className="mr-1.5 font-medium text-muted">Такт {i.measure + 1}, доля {i.beat}.</span>
                {i.text}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
