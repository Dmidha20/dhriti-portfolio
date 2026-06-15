import type { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  value: string;
  label: string;
}

export default function StatCard({ icon, value, label }: StatCardProps) {
  return (
    <div className="group flex items-center gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.07]
                    hover:border-indigo-500/35 hover:bg-indigo-600/5 transition-all duration-300">
      <div className="p-3 rounded-xl bg-indigo-600/15 border border-indigo-500/20 text-indigo-400
                      group-hover:bg-indigo-600/25 group-hover:text-indigo-300 transition-all duration-300">
        {icon}
      </div>
      <div>
        <p className="text-2xl font-black text-white leading-none mb-0.5">{value}</p>
        <p className="text-sm text-gray-400">{label}</p>
      </div>
    </div>
  );
}
