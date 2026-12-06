const Main = () => {
    return (
        <div className="flex flex-col gap-3 w-[80%]">
        <div className="border-b-4 border-[#ffcd00] py-3">
          <div className="flex justify-between items-center">
            <p className="font-bold uppercase text-sm text-[#ffcd00] tracking-wider">Monthly Sunday Schedule</p>
            <MonthSchedule/>
          </div>
          <h1 className="bg-gradient-to-l text-4xl font-bold uppercase from-white to-[#FFD700] bg-clip-text text-transparent">
            Sunday Service Rundown
          </h1>
        </div>
        <div className='p-2 bg-[#424242] rounded-sm overflow-hidden'>
          <div className=" w-full overflow-x-auto touch-pan-x">
            <table className="w-full min-w-[640px] border border-zinc-500 border-collapse">
              <thead>
                <tr>
                  <th className="bg-[#1c1c1c] border-b border-zinc-800"></th>
                  <th colSpan={2} className="bg-[#ffcd00] text-black uppercase tracking-wide text-sm p-3 border-r border-zinc-800">December 6</th>
                  <th colSpan={2} className="bg-[#ffcd00] text-black uppercase tracking-wide text-sm p-3 border-r border-zinc-800">December 13</th>
                  <th colSpan={2} className="bg-[#ffcd00] text-black uppercase tracking-wide text-sm p-3 border-r border-zinc-800">December 20</th>
                  <th colSpan={2} className="bg-[#ffcd00] text-black uppercase tracking-wide text-sm p-3">December 27</th>
                </tr>
                <tr>
                  <th className="bg-[#1c1c1c] border-b border-zinc-800"></th>
                  <th className="bg-[#1c1c1c] text-xs text-[#ffcd00]">AM</th>
                  <th className="bg-[#1c1c1c] text-xs text-[#ffcd00]">PM</th>
                  <th className="bg-[#1c1c1c] text-xs text-[#ffcd00]">AM</th>
                  <th className="bg-[#1c1c1c] text-xs text-[#ffcd00]">PM</th>
                  <th className="bg-[#1c1c1c] text-xs text-[#ffcd00]">AM</th>
                  <th className="bg-[#1c1c1c] text-xs text-[#ffcd00]">PM</th>
                  <th className="bg-[#1c1c1c] text-xs text-[#ffcd00]">AM</th>
                  <th className="bg-[#1c1c1c] text-xs text-[#ffcd00]">PM</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 text-center font-bold uppercase text-xs bg-[#363636] border-b border-zinc-800">Prompter</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                </tr>
                <tr>
                  <td className="p-3 text-center font-bold uppercase text-xs bg-[#363636] border-b border-zinc-800">LED</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                </tr>
                <tr>
                  <td className="p-3 text-center font-bold uppercase text-xs bg-[#363636] border-b border-zinc-800">Preaching Support</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                  <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">test</td>
                </tr>
              </tbody>
            </table>
          </div>
          
        </div>
      </div>
    )
}

export default Main;