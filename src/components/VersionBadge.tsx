const VersionBadge = () => {
  return (
    <div 
      className="fixed top-4 right-4 z-50 bg-slate-900/90 backdrop-blur-sm border border-slate-700/50 rounded px-2.5 py-1 text-xs font-mono text-slate-300 hover:text-cyan-400 transition-colors cursor-default"
      title="v2.5.0 - Sticky footer fix"
    >
      v2.5.0
    </div>
  );
};

export default VersionBadge;
