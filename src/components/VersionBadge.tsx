const VersionBadge = () => {
  // Last updated: August 10, 2026 05:05 UTC
  const lastUpdated = "Aug 10, 2026 • 05:05 UTC";
  
  return (
    <div 
      className="fixed top-4 right-4 z-50 bg-slate-900/90 backdrop-blur-sm border border-slate-700/50 rounded px-3 py-1.5 text-xs font-mono text-slate-300 hover:text-cyan-400 transition-colors cursor-default"
      title={`v2.5.0 - Sticky footer fix\nLast updated: ${lastUpdated}`}
    >
      <div className="whitespace-nowrap">v2.5.0</div>
      <div className="text-slate-500 text-[10px]">{lastUpdated}</div>
    </div>
  );
};

export default VersionBadge;
