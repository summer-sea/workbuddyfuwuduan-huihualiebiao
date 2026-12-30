import React from 'react';

export const inject = ['slots', 'sessions', 'locale'];

/** @param {import('@tencent-ai/codebuddy-code/mods/client').ModContext<['slots','sessions','locale']>} ctx */
export function apply(ctx) {
  const ns = 'session-history';
  ctx.locale.register(ns, {
    zh: {
      title: '历史会话',
      search: '筛选会话…',
      refresh: '刷新',
      newChat: '新建会话',
      loading: '加载中…',
      empty: '暂无历史会话',
      noMatch: '没有匹配的会话',
      error: '加载失败',
      pinned: '置顶',
      open: '打开会话',
      collapse: '折叠历史会话',
      expand: '展开历史会话',
      justNow: '刚刚',
      minutes: '分钟前',
      hours: '小时前',
      days: '天前'
    },
    en: {
      title: 'Sessions',
      search: 'Filter sessions…',
      refresh: 'Refresh',
      newChat: 'New session',
      loading: 'Loading…',
      empty: 'No history sessions',
      noMatch: 'No matching sessions',
      error: 'Failed to load',
      pinned: 'Pinned',
      open: 'Open session',
      collapse: 'Collapse sessions',
      expand: 'Expand sessions',
      justNow: 'just now',
      minutes: 'm ago',
      hours: 'h ago',
      days: 'd ago'
    }
  });

  styles.insert(
    '.sh-side{display:flex;flex-direction:column;width:100%;min-width:0;background:transparent;border:0;border-radius:0;box-shadow:none}' +
    '.sh-side-head{display:flex;align-items:center;gap:4px;box-sizing:border-box;min-height:28px;margin:2px 8px 2px;padding:0 4px;border:0;border-radius:6px;background:transparent;color:var(--color-text-tertiary);font:inherit;font-size:calc(11px * var(--cb-font-scale,1));font-weight:500;line-height:16px;letter-spacing:.02em;cursor:default;user-select:none;text-align:left}' +
    '.sh-side-chevron{display:inline-block;font-size:9px;line-height:1;color:var(--color-text-tertiary);transition:transform .12s ease;flex-shrink:0}' +
    '.sh-side-chevron.open{transform:rotate(90deg)}' +
    '.sh-side-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.sh-side-count{font-size:calc(11px * var(--cb-font-scale,1));font-weight:500;color:var(--color-text-tertiary);flex-shrink:0}' +
    '.sh-side-actions{display:flex;align-items:center;gap:2px;flex-shrink:0}' +
    '.sh-side-icon{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--color-text-tertiary);font:inherit;font-size:12px;line-height:1;cursor:pointer;transition:background-color .15s,color .15s}' +
    '.sh-side-icon:hover:not(:disabled){background:var(--color-bg-row-hover);color:var(--color-text-secondary)}' +
    '.sh-side-icon:disabled{opacity:.45;cursor:default}' +
    '.sh-side-body{display:flex;flex-direction:column;gap:6px;padding:0 8px 4px}' +
    '.sh-side-search{box-sizing:border-box;height:36px;width:100%;padding:0 10px;font:inherit;font-size:calc(13px * var(--cb-font-scale,1));font-weight:400;background:var(--color-bg-tertiary);color:var(--color-text-primary);border:1px solid transparent;border-radius:8px;outline:none;transition:border-color .15s}' +
    '.sh-side-search::placeholder{color:var(--color-text-tertiary)}' +
    '.sh-side-search:focus{border-color:color-mix(in srgb, var(--color-accent-brand) 50%, transparent)}' +
    '.sh-side-list{display:flex;flex-direction:column;gap:2px;max-height:220px;overflow-y:auto;padding-right:0}' +
    '.sh-side-item{display:flex;flex-direction:column;gap:2px;box-sizing:border-box;width:100%;min-height:48px;text-align:left;font:inherit;padding:7px 8px;background:transparent;color:var(--color-text-primary);border:0;border-radius:6px;cursor:pointer;transition:background-color .15s}' +
    '.sh-side-item:hover{background:var(--color-bg-hover)}' +
    '.sh-side-item:disabled{opacity:.55;cursor:default}' +
    '.sh-side-row{display:flex;align-items:center;gap:6px;min-width:0}' +
    '.sh-side-label{flex:1;min-width:0;font-size:calc(13px * var(--cb-font-scale,1));font-weight:500;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.sh-side-time{font-size:calc(11px * var(--cb-font-scale,1));color:var(--color-text-tertiary);flex-shrink:0}' +
    '.sh-side-badge{font-size:calc(11px * var(--cb-font-scale,1));line-height:calc(16px * var(--cb-font-scale,1));padding:0 5px;border:0;border-radius:9999px;background:var(--color-bg-tertiary);color:var(--color-accent-blue);font-weight:500;flex-shrink:0}' +
    '.sh-side-preview{font-size:calc(11px * var(--cb-font-scale,1));color:var(--color-text-tertiary);line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.sh-side-state{padding:10px 6px;text-align:center;font-size:calc(11px * var(--cb-font-scale,1));color:var(--color-text-tertiary)}' +
    '.sh-side-err{padding:6px 8px;font-size:calc(11px * var(--cb-font-scale,1));color:var(--color-text-secondary);background:var(--color-error-bg);border:1px solid color-mix(in srgb, var(--color-accent-red) 20%, transparent);border-radius:8px}' +
    '.sh-side :is(button,input):focus-visible{outline:2px solid var(--color-focus-ring);outline-offset:-2px}'
  );

  function relTime(ts, t) {
    if (!ts) return '';
    const diff = Math.max(0, Date.now() - (ts > 1e12 ? ts : ts * 1000));
    const m = Math.floor(diff / 60000);
    if (m < 1) return t('justNow');
    if (m < 60) return m + t('minutes');
    const h = Math.floor(m / 60);
    if (h < 24) return h + t('hours');
    return Math.floor(h / 24) + t('days');
  }

  function textOf(item) {
    return String(item.label || item.firstUserMessage || item.lastUserMessage || item.sessionId || '');
  }

  ctx.slots.register(
    { name: 'app.sidebar.agents.list.before', id: ns, label: () => ctx.locale.t(ns, 'title'), order: -10 },
    function SessionHistorySidebar() {
      const t = ctx.locale.useT(ns);
      const [open, setOpen] = React.useState(true);
      const [items, setItems] = React.useState([]);
      const [loading, setLoading] = React.useState(true);
      const [error, setError] = React.useState('');
      const [query, setQuery] = React.useState('');
      const [busyId, setBusyId] = React.useState('');

      const load = React.useCallback(async () => {
        setLoading(true);
        setError('');
        try {
          const page = await ctx.sessions.history({ limit: 100 });
          const rows = Array.isArray(page) ? page : (page && Array.isArray(page.items) ? page.items : []);
          rows.sort((a, b) => {
            if (!!b.pinned !== !!a.pinned) return b.pinned ? 1 : -1;
            return (b.updatedAt || 0) - (a.updatedAt || 0);
          });
          setItems(rows);
        } catch (err) {
          setError(String(err && err.message ? err.message : err));
        } finally {
          setLoading(false);
        }
      }, []);

      React.useEffect(() => {
        load();
        const dispose = ctx.sessions.subscribe(() => { load(); });
        return () => { if (typeof dispose === 'function') dispose(); };
      }, [load]);

      const openSession = async (item) => {
        setBusyId(item.sessionId);
        try {
          await ctx.sessions.open(item.sessionId, item.cwd);
        } catch (err) {
          setError(String(err && err.message ? err.message : err));
        } finally {
          setBusyId('');
        }
      };

      const newChat = async () => {
        setError('');
        try {
          const id = await ctx.sessions.createForeground();
          if (id) await ctx.sessions.open(id);
          else await load();
        } catch (err) {
          setError(String(err && err.message ? err.message : err));
        }
      };

      const q = query.trim().toLowerCase();
      const filtered = q
        ? items.filter(item => [item.label, item.firstUserMessage, item.lastUserMessage, item.sessionId]
            .some(v => String(v || '').toLowerCase().includes(q)))
        : items;

      return React.createElement('section', { className: 'sh-side' },
        React.createElement('div', { className: 'sh-side-head' },
          React.createElement('button', {
            type: 'button', className: 'sh-side-icon',
            title: open ? t('collapse') : t('expand'),
            'aria-label': open ? t('collapse') : t('expand'),
            onClick: () => setOpen(v => !v)
          }, React.createElement('span', { className: 'sh-side-chevron' + (open ? ' open' : '') }, '▶')),
          React.createElement('span', { className: 'sh-side-title' }, t('title')),
          React.createElement('span', { className: 'sh-side-count' }, String(filtered.length)),
          React.createElement('div', { className: 'sh-side-actions' },
            React.createElement('button', {
              type: 'button', className: 'sh-side-icon', title: t('refresh'),
              'aria-label': t('refresh'), onClick: load, disabled: loading
            }, '↻'),
            React.createElement('button', {
              type: 'button', className: 'sh-side-icon', title: t('newChat'),
              'aria-label': t('newChat'), onClick: newChat
            }, '＋'))),
        open ? React.createElement('div', { className: 'sh-side-body' },
          React.createElement('input', {
            className: 'sh-side-search', type: 'search', value: query,
            placeholder: t('search'), 'aria-label': t('search'),
            onChange: e => setQuery(e.target.value)
          }),
          error ? React.createElement('div', { className: 'sh-side-err' }, t('error') + ': ' + error) : null,
          loading
            ? React.createElement('div', { className: 'sh-side-state' }, t('loading'))
            : filtered.length === 0
              ? React.createElement('div', { className: 'sh-side-state' }, q ? t('noMatch') : t('empty'))
              : React.createElement('div', { className: 'sh-side-list' }, filtered.map(item =>
                  React.createElement('button', {
                    type: 'button', key: item.sessionId, className: 'sh-side-item',
                    disabled: busyId === item.sessionId,
                    title: t('open') + ': ' + textOf(item),
                    onClick: () => openSession(item)
                  },
                    React.createElement('div', { className: 'sh-side-row' },
                      React.createElement('span', { className: 'sh-side-label' }, textOf(item)),
                      item.pinned ? React.createElement('span', { className: 'sh-side-badge' }, t('pinned')) : null,
                      React.createElement('span', { className: 'sh-side-time' }, relTime(item.updatedAt, t))),
                    (item.firstUserMessage || item.lastUserMessage)
                      ? React.createElement('div', { className: 'sh-side-preview' },
                          String(item.lastUserMessage || item.firstUserMessage).slice(0, 80))
                      : null
                  ))))
          : null
      );
    }
  );
}
