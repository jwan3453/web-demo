"use client";

// Figma asset URLs (valid for 7 days from generation)
const imgMeshGradient = "https://www.figma.com/api/mcp/asset/3c7dc0fb-92b2-4b42-bd88-a4a344e397be";
const imgUserAvatar = "https://www.figma.com/api/mcp/asset/89a5c1ac-6a9f-45e7-af33-8485782b5636";
const imgDecorLines = "https://www.figma.com/api/mcp/asset/cee7e154-f9ee-4139-a03c-5a565903aeec";
const imgEthIcon = "https://www.figma.com/api/mcp/asset/71aee8e8-bd4f-4648-9d4a-8a61d7276bac";
const imgGraphEth = "https://www.figma.com/api/mcp/asset/c1e74a6a-2b14-4cc1-92fd-2f63aa989d02";
const imgGraphBtc = "https://www.figma.com/api/mcp/asset/3ec5a218-162c-436f-a7a2-367109479bf6";
const imgBtcLogo = "https://www.figma.com/api/mcp/asset/2956ba68-8543-47e0-a5cf-744d75ee00ce";
const imgLtcIcon = "https://www.figma.com/api/mcp/asset/c7089fb4-beec-4c55-9c7c-7899524ad772";
const imgXrpIcon = "https://www.figma.com/api/mcp/asset/243e1964-88d1-4ab2-bd8e-d436c16df9c5";
const imgSettingsIcon = "https://www.figma.com/api/mcp/asset/472f12b8-b9c6-43aa-a452-9abdd4deef4d";
const imgDashboardIcon = "https://www.figma.com/api/mcp/asset/c575b6f1-652f-458a-9e9b-8c9437c73484";
const imgExchangeIcon = "https://www.figma.com/api/mcp/asset/1f5da665-5828-4ef4-9ab1-b97a320b464e";
const imgUserIcon = "https://www.figma.com/api/mcp/asset/8b718969-2873-4480-a02a-ff67c9d6505f";

interface HoldingItem {
  name: string;
  symbol: string;
  amount: string;
  value: string;
  graph: string;
  graphTransform: string;
  iconContent: React.ReactNode;
}

const holdings: HoldingItem[] = [
  {
    name: "Ethereum",
    symbol: "ETH",
    amount: "50 ETH",
    value: "$503.12",
    graph: imgGraphEth,
    graphTransform: "scaleY(-1)",
    iconContent: (
      <img src={imgEthIcon} alt="ETH" className="w-12 h-[45px] object-contain" />
    ),
  },
  {
    name: "Bitcoin",
    symbol: "BTC",
    amount: "2.05 BTC",
    value: "$26927",
    graph: imgGraphBtc,
    graphTransform: "scaleY(-1) rotate(180deg)",
    iconContent: (
      <div className="w-12 h-[45px] bg-[#212125] rounded-[6px] flex items-center justify-center">
        <img src={imgBtcLogo} alt="BTC" className="w-[70%] h-[70%] object-contain" />
      </div>
    ),
  },
  {
    name: "Litecoin",
    symbol: "LTC",
    amount: "2.05 LTC",
    value: "$6927",
    graph: imgGraphEth,
    graphTransform: "scaleY(-1)",
    iconContent: (
      <div className="w-12 h-[45px] bg-[#212125] rounded-[6px] flex items-center justify-center">
        <img src={imgLtcIcon} alt="LTC" className="w-[65%] h-[65%] object-contain brightness-200" />
      </div>
    ),
  },
  {
    name: "Ripple",
    symbol: "XRP",
    amount: "2.05 XRP",
    value: "$4637",
    graph: imgGraphEth,
    graphTransform: "scaleY(-1)",
    iconContent: (
      <div className="w-12 h-[45px] bg-[#212125] rounded-[6px] flex items-center justify-center">
        <img src={imgXrpIcon} alt="XRP" className="w-[65%] h-[65%] object-contain" />
      </div>
    ),
  },
];

export default function Home() {
  return (
    <div className="flex items-start justify-center min-h-screen bg-[#111] py-8">
      {/* Phone frame */}
      <div
        className="relative bg-[#070707] overflow-hidden"
        style={{
          width: 375,
          minHeight: 812,
          borderRadius: 40,
          boxShadow: "0 40px 100px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.08)",
        }}
      >
        {/* Decorative diagonal lines */}
        <div
          className="absolute pointer-events-none select-none overflow-hidden"
          style={{ left: -41, top: 88, width: 450, height: 257, zIndex: 0 }}
        >
          <img
            src={imgDecorLines}
            alt=""
            className="w-full h-full object-contain opacity-70"
            style={{ transform: "rotate(-17.72deg)" }}
          />
        </div>

        {/* ── Status Bar ── */}
        <div
          className="relative flex items-center justify-between px-6 pt-3"
          style={{ zIndex: 10 }}
        >
          <span
            className="text-white text-[15px] font-semibold tracking-[-0.3px]"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            09:41
          </span>
          <div className="flex items-center gap-[6px]">
            {/* Signal */}
            <svg width="17" height="12" viewBox="0 0 17 12" fill="white">
              <rect x="0" y="5" width="3" height="7" rx="0.5" />
              <rect x="4.5" y="3.5" width="3" height="8.5" rx="0.5" />
              <rect x="9" y="2" width="3" height="10" rx="0.5" />
              <rect x="13.5" y="0" width="3" height="12" rx="0.5" />
            </svg>
            {/* WiFi */}
            <svg width="16" height="12" viewBox="0 0 24 17" fill="white">
              <path d="M12 13.5C11.17 13.5 10.5 14.17 10.5 15C10.5 15.83 11.17 16.5 12 16.5C12.83 16.5 13.5 15.83 13.5 15C13.5 14.17 12.83 13.5 12 13.5Z" />
              <path d="M12 9C9.76 9 7.76 9.97 6.35 11.5L7.77 12.92C8.79 11.75 10.31 11 12 11C13.69 11 15.21 11.75 16.23 12.92L17.65 11.5C16.24 9.97 14.24 9 12 9Z" />
              <path d="M12 4.5C8.53 4.5 5.41 5.97 3.2 8.3L4.62 9.72C6.44 7.75 9.08 6.5 12 6.5C14.92 6.5 17.56 7.75 19.38 9.72L20.8 8.3C18.59 5.97 15.47 4.5 12 4.5Z" />
              <path d="M12 0C7.28 0 3.02 2 0 5.2L1.42 6.62C4.04 3.82 7.82 2 12 2C16.18 2 19.96 3.82 22.58 6.62L24 5.2C20.98 2 16.72 0 12 0Z" />
            </svg>
            {/* Battery */}
            <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
              <rect x="0.5" y="0.5" width="21" height="11" rx="2" stroke="white" strokeOpacity="0.35" />
              <rect x="1.5" y="1.5" width="16" height="9" rx="1.5" fill="white" />
              <path d="M23 4V8C23.8 7.5 24.5 6.8 24.5 6C24.5 5.2 23.8 4.5 23 4Z" fill="white" fillOpacity="0.4" />
            </svg>
          </div>
        </div>

        {/* ── Header Row ── */}
        <div
          className="relative flex items-center justify-between px-6 mt-2"
          style={{ zIndex: 10 }}
        >
          <div className="w-12 h-12 rounded-full overflow-hidden">
            <img
              src={imgUserAvatar}
              alt="Alex"
              className="w-full h-full object-cover"
            />
          </div>
          <button className="w-6 h-6 opacity-90 hover:opacity-100">
            <img src={imgSettingsIcon} alt="Settings" className="w-full h-full object-contain" />
          </button>
        </div>

        {/* ── Greeting ── */}
        <div className="relative px-6 mt-4" style={{ zIndex: 10 }}>
          <p className="text-[24px]" style={{ fontFamily: "'Poppins', sans-serif" }}>
            <span className="text-white">Hello </span>
            <span className="text-white font-medium">Alex</span>
          </p>
        </div>

        {/* ── Balance Card ── */}
        <div
          className="relative mx-6 mt-4 rounded-[16px] overflow-hidden"
          style={{ height: 100, zIndex: 10 }}
        >
          {/* Mesh gradient background */}
          <img
            src={imgMeshGradient}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Glass overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: "rgba(255,255,255,0.24)",
              backdropFilter: "blur(10px)",
            }}
          />
          {/* Card content */}
          <div className="relative z-10 h-full flex flex-col justify-center px-5">
            <p
              className="text-[#272727] text-[16px]"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Current Balance
            </p>
            <div className="flex items-center gap-3 mt-[2px]">
              <p
                className="text-[#1d1d1d] text-[24px] font-bold"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                $87,430.12
              </p>
              <div className="flex items-center gap-[3px]">
                <svg
                  width="10"
                  height="12"
                  viewBox="0 0 10 12"
                  fill="none"
                  style={{ transform: "rotate(90deg)" }}
                >
                  <path d="M5 0L10 10H0L5 0Z" fill="#6552fe" />
                </svg>
                <span
                  className="text-[14px] font-bold"
                  style={{ fontFamily: "'Inter', sans-serif", color: "#6552fe" }}
                >
                  10.2%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Action Buttons ── */}
        <div className="relative flex gap-4 mx-6 mt-[18px]" style={{ zIndex: 10 }}>
          <button
            className="flex-1 py-[10px] rounded-[16px] text-white text-[16px] font-normal transition-opacity hover:opacity-90"
            style={{ background: "#6552fe", fontFamily: "'Poppins', sans-serif" }}
          >
            Deposit
          </button>
          <button
            className="flex-1 py-[10px] rounded-[16px] text-white text-[16px] font-normal border border-white transition-opacity hover:opacity-80"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Withdraw
          </button>
        </div>

        {/* ── Holdings Header ── */}
        <div
          className="relative flex items-center justify-between px-6 mt-8"
          style={{ zIndex: 10 }}
        >
          <h2
            className="text-white text-[20px] font-bold"
            style={{ fontFamily: "'Poppins', sans-serif", lineHeight: "20px" }}
          >
            Holdings
          </h2>
          <button
            className="text-white text-[14px] underline font-medium"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            See All
          </button>
        </div>

        {/* ── Holdings List ── */}
        <div className="relative px-6 mt-4 flex flex-col" style={{ zIndex: 10, gap: 18 }}>
          {holdings.map((item) => (
            <div key={item.symbol} className="flex items-center">
              {/* Token icon */}
              <div className="shrink-0">{item.iconContent}</div>

              {/* Name + Symbol */}
              <div className="ml-3 flex-1 min-w-0">
                <p
                  className="text-white text-[16px] font-bold leading-tight truncate"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {item.name}
                </p>
                <p
                  className="text-[#6c757d] text-[14px] leading-tight"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {item.symbol}
                </p>
              </div>

              {/* Sparkline */}
              <div className="mx-2 w-[66px] h-[33px] overflow-hidden shrink-0">
                <img
                  src={item.graph}
                  alt="chart"
                  className="w-full h-full object-contain"
                  style={{ transform: item.graphTransform }}
                />
              </div>

              {/* Value + Amount */}
              <div className="text-right shrink-0">
                <p
                  className="text-white text-[16px] font-bold leading-tight"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {item.value}
                </p>
                <p
                  className="text-[#6c757d] text-[10px] font-bold leading-tight"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {item.amount}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Spacer for tab bar */}
        <div style={{ height: 100 }} />

        {/* ── Bottom Tab Bar ── */}
        <div
          className="absolute bottom-0 left-0 right-0 flex items-end"
          style={{
            height: 83,
            background: "rgba(7,7,7,0.96)",
            borderTop: "0.5px solid rgba(185,193,217,0.2)",
            zIndex: 20,
          }}
        >
          <div className="flex w-full pb-4">
            {/* Dashboard – active */}
            <button className="flex-1 flex flex-col items-center justify-center gap-1 pt-3">
              <img
                src={imgDashboardIcon}
                alt="Dashboard"
                className="w-[30px] h-7 object-contain"
                style={{ filter: "invert(40%) sepia(90%) saturate(3000%) hue-rotate(230deg) brightness(110%)" }}
              />
            </button>
            {/* Exchange */}
            <button className="flex-1 flex flex-col items-center justify-center gap-1 pt-3 opacity-50">
              <img src={imgExchangeIcon} alt="Exchange" className="w-6 h-6 object-contain" />
            </button>
            {/* Profile */}
            <button className="flex-1 flex flex-col items-center justify-center gap-1 pt-3 opacity-50">
              <img src={imgUserIcon} alt="Profile" className="w-6 h-6 object-contain" />
            </button>
          </div>
          {/* Home indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] rounded-full bg-[rgba(185,193,217,0.5)]" />
        </div>
      </div>
    </div>
  );
}
