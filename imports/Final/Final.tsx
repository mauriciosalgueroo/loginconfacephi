import svgPaths from "./svg-sx0itw9mad";
import imgTopBar from "./1914c9f53ad5fcb2752c9ea5347664421bb0d0cd.png";
import imgEllipse130 from "./a4d92c2b9f6b6f1624b2f1fbf8ac86f08e474bb2.png";
import imgXfDec25Nativebanner2 from "./d08957ea74037fce3bab49bc5d8dbb2118078aff.png";
import imgCaBanner20261 from "./38a8fe2ba72e6d37df1bcbde9c57408f200cd9d5.png";

function Notch() {
  return <div className="absolute h-[30px] left-0 right-0 top-0" data-name="Notch" />;
}

function NetworkSignalDark() {
  return (
    <div className="h-[14px] relative shrink-0 w-[20px]" data-name="Network Signal / Dark">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 14">
        <g id="Network Signal / Dark">
          <path clipRule="evenodd" d={svgPaths.p1f162900} fill="var(--fill-0, #D1D1D6)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p1d5dbe40} fill="var(--fill-0, #D1D1D6)" fillRule="evenodd" id="Path_2" />
          <path clipRule="evenodd" d={svgPaths.p18019e00} fill="var(--fill-0, #D1D1D6)" fillRule="evenodd" id="Path_3" />
          <path clipRule="evenodd" d={svgPaths.p342c3400} fill="var(--fill-0, #EBEBF5)" fillOpacity="0.3" fillRule="evenodd" id="Empty Bar" />
          <path clipRule="evenodd" d={svgPaths.p1f162900} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_4" />
          <path clipRule="evenodd" d={svgPaths.p1d5dbe40} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_5" />
          <path clipRule="evenodd" d={svgPaths.p18019e00} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_6" />
        </g>
      </svg>
    </div>
  );
}

function WiFiSignalDark() {
  return (
    <div className="h-[14px] relative shrink-0 w-[16px]" data-name="WiFi Signal / Dark">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 14">
        <g id="WiFi Signal / Dark">
          <path d={svgPaths.p12821100} fill="var(--fill-0, white)" id="Path" />
          <path d={svgPaths.p3b3c95f0} fill="var(--fill-0, white)" id="Path_2" />
          <path d={svgPaths.p932c700} fill="var(--fill-0, white)" id="Path_3" />
        </g>
      </svg>
    </div>
  );
}

function BatteryDark() {
  return (
    <div className="h-[12px] relative shrink-0 w-[25px]" data-name="Battery / Dark">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 12">
        <g id="Battery / Dark">
          <path d={svgPaths.p22ccdb00} fill="var(--fill-0, #EBEBF5)" fillOpacity="0.3" id="Rectangle 23" />
          <path clipRule="evenodd" d={svgPaths.p48c4400} fill="var(--fill-0, #EBEBF5)" fillOpacity="0.3" fillRule="evenodd" id="Rectangle 21 (Stroke)" />
          <rect fill="var(--fill-0, white)" height="8" id="Rectangle 20" rx="1" width="19" x="2" y="2" />
        </g>
      </svg>
    </div>
  );
}

function StatusIcons() {
  return (
    <div className="absolute content-stretch flex gap-[4px] items-center right-[14px] top-[16px]" data-name="Status Icons">
      <NetworkSignalDark />
      <WiFiSignalDark />
      <BatteryDark />
    </div>
  );
}

function Indicator() {
  return (
    <div className="absolute right-[71px] size-[6px] top-[8px]" data-name="Indicator">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
        <g id="Indicator" />
      </svg>
    </div>
  );
}

function Component() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[15px] left-[calc(50%+0.5px)] top-1/2 w-[33px]" data-name="9:41">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 15">
        <g id="9:41">
          <g id="9:41_2">
            <path d={svgPaths.p309cf100} fill="var(--fill-0, white)" />
            <path d={svgPaths.p1285b880} fill="var(--fill-0, white)" />
            <path d={svgPaths.pa9bea00} fill="var(--fill-0, white)" />
            <path d={svgPaths.p1d3f77f0} fill="var(--fill-0, white)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function TimeDark() {
  return (
    <div className="absolute h-[21px] left-[21px] overflow-clip rounded-[20px] top-[12px] w-[54px]" data-name="Time / Dark">
      <Component />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="-translate-x-1/2 absolute h-[44px] left-[calc(50%-1px)] overflow-clip top-0 w-[375px]" data-name="Status Bar">
      <Notch />
      <StatusIcons />
      <Indicator />
      <TimeDark />
    </div>
  );
}

function Group7() {
  return (
    <div className="-translate-x-1/2 absolute contents left-[calc(50%-1px)] top-0">
      <div className="-translate-x-1/2 absolute h-[44px] left-[calc(50%-1px)] mix-blend-multiply opacity-10 top-0 w-[375px]" />
      <StatusBar />
    </div>
  );
}

function Group9() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[40px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="40" src={imgEllipse130} width="40" />
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[8px] items-start leading-[0] relative shrink-0">
      <Group9 />
      <p className="[word-break:break-word] font-['Nunito_Sans:Regular',sans-serif] not-italic relative shrink-0 text-[0px] text-white tracking-[0.0733px] whitespace-pre">
        <span className="leading-[19.8px] text-[15px]">{`Hola, `}</span>
        <span className="font-['Nunito_Sans:Bold',sans-serif] leading-[19.8px] text-[15px]">
          {`Mauricio `}
          <br aria-hidden />
        </span>
        <span className="leading-[19.8px] text-[15px]">¿</span>
        <span className="leading-[19.8px] text-[15px]">Por dónde empezamos</span>
        <span className="leading-[19.8px] text-[15px]">?</span>
      </p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[9.96%_14.58%_10.4%_14.58%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.6667 25.4824">
        <g id="Group">
          <path d={svgPaths.p1de40500} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[10.29%_10.32%_9.83%_9.82%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.5537 25.5617">
        <g id="Group">
          <path d={svgPaths.pc7ea200} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="Interaccion_alerta">
        <Group />
      </div>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none rotate-180">
          <button className="block cursor-pointer overflow-clip relative size-[32px]" data-name="Interaccion_buscar">
            <Group1 />
          </button>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-center justify-between left-1/2 top-[44px] w-[345px]">
      <Frame4 />
      <Frame3 />
      <div className="absolute left-[276px] size-[12px] top-[6px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
          <circle cx="6" cy="6" fill="var(--fill-0, #C30000)" id="Ellipse 126" r="5.5" stroke="var(--stroke-0, white)" />
        </svg>
      </div>
    </div>
  );
}

function NativeDisplay() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-0 px-[16px] top-0" data-name="Native Display">
      <div className="h-[120.092px] relative rounded-[8px] shrink-0 w-[320.245px]" data-name="XF_DEC25_nativebanner 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgXfDec25Nativebanner2} />
      </div>
      <div className="h-[120px] pointer-events-none relative rounded-[8px] shrink-0 w-[320px]" data-name="CA_banner_2026 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[8px] size-full" src={imgCaBanner20261} />
        <div aria-hidden className="absolute border border-[#eee] border-solid inset-0 rounded-[8px]" />
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="h-[120px] relative shrink-0 w-full">
      <NativeDisplay />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[108px] items-center relative shrink-0 w-[345px]">
      <p className="[word-break:break-word] font-['Nunito_Sans:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#3f3f3f] text-[12px] tracking-[0.1px] w-[181.413px]">Ocultar montos de mis cuentas</p>
      <div className="h-[31px] relative shrink-0 w-[53.48px]" data-name="Mode=Dark, State=Off">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 53.4802 31.0002">
          <path clipRule="evenodd" d={svgPaths.p19c89970} fill="var(--fill-0, #787880)" fillOpacity="0.32" fillRule="evenodd" id="Background" />
        </svg>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%-10px)] size-[27px] top-1/2" data-name="Knob">
          <div className="absolute inset-[-20.37%_-31.48%_-42.59%_-31.48%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
              <g filter="url(#filter0_dd_28_1818)" id="Knob">
                <path clipRule="evenodd" d={svgPaths.p1002780} fill="var(--fill-0, white)" fillRule="evenodd" />
                <path d={svgPaths.p1f6f4600} stroke="var(--stroke-0, black)" strokeOpacity="0.04" strokeWidth="0.5" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="44" id="filter0_dd_28_1818" width="44" x="0" y="0">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feOffset dy="3" />
                  <feGaussianBlur stdDeviation="0.5" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0" />
                  <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_28_1818" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feOffset dy="3" />
                  <feGaussianBlur stdDeviation="4" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0" />
                  <feBlend in2="effect1_dropShadow_28_1818" mode="normal" result="effect2_dropShadow_28_1818" />
                  <feBlend in="SourceGraphic" in2="effect2_dropShadow_28_1818" mode="normal" result="shape" />
                </filter>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function AccountBalance() {
  return (
    <div className="content-stretch flex font-['Nunito_Sans:ExtraBold',sans-serif] items-start relative shrink-0 text-[#00693c] text-center" data-name="Account Balance">
      <p className="leading-[37.5px] relative shrink-0 text-[30px] tracking-[0.1px]">$00.</p>
      <p className="leading-[22.5px] relative shrink-0 text-[18px] tracking-[0.5px]">00</p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="[word-break:break-word] content-stretch flex items-start justify-between mr-[-40px] not-italic relative shrink-0 w-[313px] whitespace-nowrap">
      <div className="flex flex-col font-['Nunito_Sans:Bold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#3f3f3f] text-[14px]">
        <p className="leading-[21px]">Disponible en cuentas</p>
      </div>
      <AccountBalance />
    </div>
  );
}

function Group8() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="col-1 ml-0 mt-0 relative rounded-[8px] row-1 size-[40px]" />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Frame7 />
      <Group8 />
    </div>
  );
}

function Copy() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="copy">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_28_1830)" id="copy">
          <path d={svgPaths.p2c8fa380} id="Vector" stroke="var(--stroke-0, #3F3F3F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p38a05600} id="Vector_2" stroke="var(--stroke-0, #3F3F3F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_28_1830">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function AccountDetails() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Account Details">
      <p className="[word-break:break-word] font-['Nunito_Sans:Bold',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#3f3f3f] text-[14px] tracking-[0.1px] whitespace-nowrap">10000034014293</p>
      <Copy />
    </div>
  );
}

function AccountInfo() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Account Info">
      <div className="content-stretch flex flex-col items-start px-[8px] relative size-full">
        <p className="[word-break:break-word] font-['Nunito_Sans:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#3f3f3f] text-[14px] tracking-[0.1px] w-full">Cuenta Ahorro Premia</p>
        <AccountDetails />
      </div>
    </div>
  );
}

function AccountBalance1() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Nunito_Sans:Regular',sans-serif] items-start not-italic relative shrink-0 text-[#00693c] text-center tracking-[0.1px] whitespace-nowrap" data-name="Account Balance">
      <p className="leading-[24px] relative shrink-0 text-[16px]">$00.</p>
      <p className="leading-[18px] relative shrink-0 text-[12px]">00</p>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white drop-shadow-[0px_0px_16px_rgba(30,30,30,0.16)] relative rounded-[8px] shrink-0 w-full" data-name="Card">
      <div aria-hidden className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between p-[8px] relative size-full">
          <AccountInfo />
          <AccountBalance1 />
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <Card />
    </div>
  );
}

function Cuenta() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-[345px]" data-name="CUENTA">
      <div className="content-stretch flex flex-col gap-[8px] items-start justify-end overflow-clip p-[16px] relative rounded-[inherit] size-full">
        <Frame8 />
        <Frame5 />
      </div>
      <div aria-hidden className="absolute border border-[#e9e9e9] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_12px_0px_rgba(30,30,30,0.12)]" />
    </div>
  );
}

function Group13() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[213px] mt-[48.93px] place-items-start relative row-1">
      <div className="bg-[#e9e9e9] col-1 ml-[3.27px] mt-0 relative rounded-[24.716px] row-1 size-[49.433px]" />
      <p className="[word-break:break-word] col-1 font-['Poppins:Regular',sans-serif] leading-[11.328px] ml-0 mt-[56.07px] not-italic relative row-1 text-[#3f3f3f] text-[11.328px] whitespace-nowrap">Favorito 3</p>
    </div>
  );
}

function AddIcon() {
  return (
    <div className="col-1 ml-0 mt-0 relative row-1 size-[49.433px]" data-name="Add-Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49.4328 49.4328">
        <g id="Add-Icon">
          <circle cx="24.7164" cy="24.7164" fill="var(--fill-0, #00693C)" id="Ellipse 5" r="24.7164" />
          <g id="Group 78">
            <path d="M24.7161 16.4778V32.9554" id="Path" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.44179" />
            <path d="M32.9552 24.7163H16.4776" id="Path_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.44179" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Group14() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[12.36px] mt-[48.93px] place-items-start relative row-1">
      <p className="[word-break:break-word] col-1 font-['Poppins:Regular',sans-serif] leading-[11.328px] ml-[4.39px] mt-[56.64px] not-italic relative row-1 text-[#3f3f3f] text-[11.328px] whitespace-nowrap">Agregar</p>
      <AddIcon />
    </div>
  );
}

function Group10() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[79px] mt-[48.93px] place-items-start relative row-1">
      <div className="bg-[#e9e9e9] col-1 ml-[1.33px] mt-0 relative rounded-[24.716px] row-1 size-[49.433px]" />
      <p className="[word-break:break-word] col-1 font-['Poppins:Regular',sans-serif] leading-[11.328px] ml-0 mt-[56.57px] not-italic relative row-1 text-[#3f3f3f] text-[11.328px] whitespace-nowrap">Favorito 1</p>
    </div>
  );
}

function Group11() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[146px] mt-[48.93px] place-items-start relative row-1">
      <div className="bg-[#e9e9e9] col-1 ml-[2.3px] mt-0 relative rounded-[24.716px] row-1 size-[49.433px]" />
      <p className="[word-break:break-word] col-1 font-['Poppins:Regular',sans-serif] leading-[11.328px] ml-0 mt-[56.57px] not-italic relative row-1 text-[#3f3f3f] text-[11.328px] text-center whitespace-nowrap">Favorito 2</p>
    </div>
  );
}

function Group12() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[280px] mt-[48.93px] place-items-start relative row-1">
      <div className="bg-[#e9e9e9] col-1 ml-[3.21px] mt-0 relative rounded-[24.716px] row-1 size-[49.433px]" />
      <p className="[word-break:break-word] col-1 font-['Poppins:Regular',sans-serif] leading-[11.328px] ml-0 mt-[56.07px] not-italic relative row-1 text-[#3f3f3f] text-[11.328px] text-center whitespace-nowrap">Favorito 4</p>
    </div>
  );
}

function SendTo() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Send To">
      <div className="bg-white border-[#e9e9e9] border-[1.03px] border-solid col-1 h-[136px] ml-0 mt-0 relative rounded-[14.418px] row-1 w-[345px]" />
      <Group13 />
      <Group14 />
      <p className="[word-break:break-word] col-1 font-['Nunito_Sans:Bold',sans-serif] leading-[14.418px] ml-[12.36px] mt-[17px] not-italic relative row-1 text-[#3f3f3f] text-[14.418px] whitespace-nowrap">{`Transferir a `}</p>
      <Group10 />
      <Group11 />
      <Group12 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex items-center justify-center py-[13px] relative shrink-0">
      <p className="[word-break:break-word] font-['Nunito_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#c4c4c4] text-[14px] text-center w-[165px] whitespace-pre-wrap">{`Última conexión:  31/10/2024 02:27 p.m.`}</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[621px] items-center overflow-x-clip overflow-y-auto pb-[56px] relative shrink-0 w-full">
      <Frame2 />
      <Frame1 />
      <Cuenta />
      <SendTo />
      <Frame10 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-0 top-0 w-[375px]">
      <div className="h-[99px] rounded-bl-[16px] rounded-br-[16px] shrink-0 sticky top-0 w-full" data-name="Top Bar">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[16px] rounded-br-[16px] size-full" src={imgTopBar} />
        <Group7 />
        <Frame />
      </div>
      <Frame6 />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[9.79%_8.66%_16.66%_8.66%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.8435 17.6515">
        <g id="Group">
          <path d={svgPaths.p30e3bc00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function NavigationItem() {
  return (
    <div className="bg-[#00693c] content-stretch flex flex-col gap-px items-center justify-center p-[8px] relative rounded-[8px] shrink-0 w-[70px]" data-name="Navigation Item">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Interaccion_home">
        <Group2 />
      </div>
      <p className="[word-break:break-word] font-['Nunito_Sans:Bold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[12px] text-center text-white tracking-[0.1px] whitespace-nowrap">Productos</p>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[10.42%_8.38%_10.5%_10.42%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.4899 18.9804">
        <g id="Group">
          <path d={svgPaths.p3d87b000} fill="var(--fill-0, #66A58A)" id="Vector" />
          <path d={svgPaths.p2c4e8980} fill="var(--fill-0, #66A58A)" id="Vector_2" />
          <path d={svgPaths.p1da8a680} fill="var(--fill-0, #66A58A)" id="Vector_3" />
          <path d={svgPaths.p3f956100} fill="var(--fill-0, #66A58A)" id="Vector_4" />
          <path d={svgPaths.p25d3a9a0} fill="var(--fill-0, #66A58A)" id="Vector_5" />
          <path d={svgPaths.p26ef6c00} fill="var(--fill-0, #66A58A)" id="Vector_6" />
          <path d={svgPaths.p18302f00} fill="var(--fill-0, #66A58A)" id="Vector_7" />
          <path d={svgPaths.pc393630} fill="var(--fill-0, #66A58A)" id="Vector_8" />
          <path d={svgPaths.pba48e00} fill="var(--fill-0, #66A58A)" id="Vector_9" />
        </g>
      </svg>
    </div>
  );
}

function NavigationItem1() {
  return (
    <div className="content-stretch flex flex-col gap-px items-center justify-center p-[8px] relative rounded-[8px] shrink-0 w-[70px]" data-name="Navigation Item">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Comunicacion_pagina_web">
        <Group3 />
      </div>
      <p className="[word-break:break-word] font-['Nunito_Sans:Bold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#66a58a] text-[12px] text-center tracking-[0.1px] whitespace-nowrap">Solicitar</p>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[10.42%_8.55%_10.25%_8.55%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.8961 19.04">
        <g id="Group">
          <path d={svgPaths.pcdb9700} fill="var(--fill-0, #66A58A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function NavigationItem2() {
  return (
    <div className="content-stretch flex flex-col gap-px items-center justify-center p-[8px] relative rounded-[8px] shrink-0 w-[70px]" data-name="Navigation Item">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Accion_estrella">
        <Group4 />
      </div>
      <p className="[word-break:break-word] font-['Nunito_Sans:Bold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#66a58a] text-[12px] text-center tracking-[0.1px] whitespace-nowrap">Atajos</p>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[6.68%_17.54%_5.4%_11.29%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.4745 21.101">
        <g id="Group">
          <path d={svgPaths.p26117480} fill="var(--fill-0, #66A58A)" id="Vector" />
          <path d={svgPaths.p3994ef80} fill="var(--fill-0, #66A58A)" id="Vector_2" />
          <path d={svgPaths.p3641a400} fill="var(--fill-0, #66A58A)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function NavigationItem3() {
  return (
    <div className="content-stretch flex flex-col gap-px items-center justify-center p-[8px] relative rounded-[8px] shrink-0 w-[70px]" data-name="Navigation Item">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Comunicacion_descuentos">
        <Group5 />
      </div>
      <p className="[word-break:break-word] font-['Nunito_Sans:Bold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#66a58a] text-[12px] text-center tracking-[0.1px] whitespace-nowrap">Promo</p>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute inset-[4.2%_10.42%_10.42%_4.34%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.0002 19.0003">
        <g id="Group">
          <path d={svgPaths.p23d43a00} fill="var(--fill-0, #66A58A)" id="Vector" />
          <path d={svgPaths.p10bfca00} fill="var(--fill-0, #66A58A)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function NavigationItem4() {
  return (
    <div className="content-stretch flex flex-col gap-px items-center justify-center p-[8px] relative rounded-[8px] shrink-0 w-[70px]" data-name="Navigation Item">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Accion_ajustes">
        <Group6 />
      </div>
      <p className="[word-break:break-word] font-['Nunito_Sans:Bold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#66a58a] text-[12px] text-center tracking-[0.1px] whitespace-nowrap">Ajustes</p>
    </div>
  );
}

export default function Final() {
  return (
    <div className="bg-white relative size-full" data-name="FINAL">
      <Frame9 />
      <div className="-translate-x-1/2 absolute bg-white bottom-0 content-stretch drop-shadow-[0px_0px_24px_rgba(30,30,30,0.2)] flex h-[72px] items-center justify-between left-1/2 px-[8px] py-[4px] w-[375px]" data-name="Barra de navegación">
        <NavigationItem />
        <NavigationItem1 />
        <NavigationItem2 />
        <NavigationItem3 />
        <NavigationItem4 />
      </div>
    </div>
  );
}