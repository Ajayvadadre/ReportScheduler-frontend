import ActiveSchedules from './components/ActiveSchedules';
import CreateSchedules from './components/CreateSchedules';
// import LiveLogs from './components/LiveLogs';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="flex flex-col h-screen bg-slate-50/50 overflow-hidden">
      {/* Top Navbar */}
      <div className="h-15 flex-none">
        <Navbar />
      </div>

      {/* Main Dashboard Layout */}
      <div className="flex-1 grid grid-rows-[1fr_auto] grid-cols-[2fr_1fr] p-5 gap-4 overflow-hidden">
        {/* Left Side: Active Schedules */}
        <div className="overflow-hidden">
          <ActiveSchedules />
        </div>

        {/* Right Side: Create/Configure Form */}
        <div className="overflow-hidden"> 
          <CreateSchedules />
        </div>

        {/* Bottom Span: Live Report Logs */}
        {/* <div className="col-span-2 overflow-hidden max-h-[280px]">
          <LiveLogs />
        </div> */}
      </div>
    </div>
  );
}

export default App;
