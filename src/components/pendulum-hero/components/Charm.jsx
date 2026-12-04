export default function Charm({ refs, width, Icon, handlers }) {
  const height = width * 1.2167;
  return (
    <div ref={refs.box} className="pwh-charmbox" style={{ width, height }}>
      <button
        ref={refs.charm}
        type="button"
        className="pwh-charm"
        aria-label="Swing the charm to flip the page"
        onPointerDown={handlers.onCharmDown}
        onPointerMove={handlers.onCharmMove}
        onPointerUp={handlers.onCharmUp}
        onPointerCancel={handlers.onCharmUp}
        onKeyDown={handlers.onCharmKey}
        style={{ width, height }}
      >
        <svg className="pwh-ring" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
        </svg>
        <span className="pwh-tile">
          <Icon aria-hidden="true" style={{ width: "52%", height: "52%" }} />
        </span>
      </button>
    </div>
  );
}
