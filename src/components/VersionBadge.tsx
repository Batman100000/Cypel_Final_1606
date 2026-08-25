const VersionBadge = () => {
  return (
    <div 
      className="fixed top-4 right-4 z-[9999] bg-slate-900/95 backdrop-blur-sm border border-slate-600 rounded px-3 py-1.5 text-xs font-mono text-slate-200 hover:text-cyan-300 transition-colors cursor-default shadow-lg"
      title="Current deployment version"
    >
      v2.5.0
    </div>
  );
};

export default VersionBadge;
