const StatCard = ({ label, value, subtext, colorClass }) => (
  <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
    <p className="text-sm font-medium text-slate-500">{label}</p>
    <div className="mt-2 flex items-baseline gap-2">
      <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
      <span className="text-xs font-medium text-slate-400">{subtext}</span>
    </div>
    <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
      <div className={`h-full ${colorClass}`} style={{ width: '100%' }}></div>
    </div>
  </div>
);

function DashboardHeader({ userName, tasks }) {
  // محاسبه مقادیر واقعی بر اساس تسک‌های وارد شده
  const activeCount = tasks.filter(t => t.status !== "Done").length;
  const urgentCount = tasks.filter(t => t.priority === "High" && t.status !== "Done").length;
  const completedCount = tasks.filter(t => t.status === "Done").length;
  
  const totalTasks = tasks.length;
  const progressPercentage = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Welcome back, {userName}!</h2>
          <p className="text-sm text-slate-500">You have {urgentCount} urgent tasks to complete.</p>
        </div>
        <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">Daily Progress</span>
          <div className="h-2 w-32 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full bg-violet-500 transition-all duration-300" style={{ width: `${progressPercentage}%` }}></div>
          </div>
          <span className="text-xs font-bold text-violet-600">{progressPercentage}%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Active Tasks" value={activeCount} subtext="in progress" colorClass="bg-blue-400" />
        <StatCard label="Urgent" value={urgentCount} subtext="immediate action" colorClass="bg-pink-400" />
        <StatCard label="Completed" value={completedCount} subtext="total done" colorClass="bg-emerald-400" />
      </div>
    </div>
  );
}

export default DashboardHeader;

