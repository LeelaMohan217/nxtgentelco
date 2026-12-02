import WindowSidebar from "./WindowSidebar";
import WindowMain from "./WindowMain";

export default function AppWindow() {
  return (
    <div className="mx-auto h-[440px] w-full sm:h-[520px] xl:h-[603px] max-w-[1050px] overflow-hidden rounded-xl border border-line bg-sunken shadow-card">
      <div className="flex h-[33px] items-center gap-[6px] px-[13px]">
        <i className="size-3 rounded-full bg-[#ff5f57]" />
        <i className="size-3 rounded-full bg-[#febc2e]" />
        <i className="size-3 rounded-full bg-[#28c840]" />
      </div>
      <div className="flex h-[calc(100%-33px)] px-px">
        <WindowSidebar />
        <WindowMain />
      </div>
    </div>
  );
}
