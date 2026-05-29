import svgPaths from "./svg-y2kbt52n5m";

function IsotipoEstrellaFullColor() {
  return (
    <div className="absolute inset-[8.33%_4.17%]" data-name="Isotipo estrella - Full color 4">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 51.3333 46.6667">
        <g clipPath="url(#clip0_2_1753)" id="Isotipo estrella - Full color 4">
          <path d={svgPaths.pd577900} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p2e613480} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_2_1753">
            <rect fill="white" height="46.6667" width="51.3333" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <div className="relative shrink-0 size-[56px]" data-name="Isotipo - Estrella">
        <IsotipoEstrellaFullColor />
      </div>
      <p className="font-['Nunito_Sans:Bold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#d4ecc1] text-[32px] w-[min-content]">Hola, ¡Bienvenido a tú Súper App!</p>
      <p className="font-['Nunito_Sans:Regular',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[16px] text-white w-[min-content]">Ingresemos tu contraseña</p>
    </div>
  );
}

function MainLabel() {
  return (
    <div className="content-stretch flex items-center pl-[8px] relative shrink-0" data-name="Main Label">
      <p className="font-['Nunito_Sans:ExtraBold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-white tracking-[0.2px] whitespace-nowrap">Usuario</p>
    </div>
  );
}

function Placeholder() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-w-px relative" data-name="Placeholder">
      <p className="flex-[1_0_0] font-['Nunito_Sans:Medium',sans-serif] font-medium leading-[24px] min-w-px relative text-[#3f3f3f] text-[16px] tracking-[0.2px]" style={{ fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
        MAURICIOSAL
      </p>
    </div>
  );
}

function Icon() {
  return <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-name="Icon" />;
}

function Container() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#c4c4c4] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[16px] py-[12px] relative size-full">
          <Placeholder />
          <Icon />
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Frame">
      <Container />
    </div>
  );
}

function MainLabel1() {
  return (
    <div className="content-stretch flex items-center pl-[8px] relative shrink-0" data-name="Main Label">
      <p className="font-['Nunito_Sans:ExtraBold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-white tracking-[0.2px] whitespace-nowrap">{`Contraseña `}</p>
    </div>
  );
}

function Placeholder1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-w-px relative" data-name="Placeholder">
      <p className="flex-[1_0_0] font-['Nunito_Sans:Medium',sans-serif] font-medium leading-[24px] min-w-px relative text-[#3f3f3f] text-[16px] tracking-[0.2px]" style={{ fontVariationSettings: "'wdth' 100, 'YTLC' 500" }}>
        ASDAD2
      </p>
    </div>
  );
}

function Icon1() {
  return <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-name="Icon" />;
}

function Container1() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#c4c4c4] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[16px] py-[12px] relative size-full">
          <Placeholder1 />
          <Icon1 />
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Frame">
      <Container1 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[343px]">
      <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="Input - text">
        <MainLabel />
        <Frame />
      </div>
      <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="Input - text">
        <MainLabel1 />
        <Frame1 />
      </div>
      <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Button - Tertiary">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
            <p className="flex-[1_0_0] font-['Nunito_Sans:Bold',sans-serif] leading-[24px] min-w-px not-italic relative text-[#f5f5f5] text-[16px] text-center tracking-[0.2px]">No recuerdo mi contraseña</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <div className="bg-[#00693c] h-[48px] relative rounded-[8px] shrink-0 w-full" data-name="Button - Primary">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[16px] py-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Nunito_Sans:Bold',sans-serif] leading-[24px] min-w-px not-italic relative text-[16px] text-center text-white tracking-[0.2px]">Ingresar</p>
          </div>
        </div>
      </div>
      <div className="h-[48px] relative rounded-[8px] shrink-0 w-full" data-name="Button - Secondary">
        <div aria-hidden="true" className="absolute border border-[#f5f5f5] border-solid inset-[-0.5px] pointer-events-none rounded-[8.5px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[16px] py-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Nunito_Sans:Bold',sans-serif] leading-[24px] min-w-px not-italic relative text-[#f5f5f5] text-[16px] text-center tracking-[0.2px]">Regresar</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[52px] relative shrink-0 w-full">
      <Frame3 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[32px] items-start left-1/2 top-[calc(50%+64.5px)] w-[343px]">
      <Frame2 />
      <Frame5 />
      <Frame6 />
    </div>
  );
}

export default function IPhone13Mini() {
  return (
    <div className="relative size-full" style={{ backgroundImage: "linear-gradient(204.789deg, rgb(0, 105, 60) 0%, rgb(19, 45, 34) 100%)" }} data-name="iPhone 13 mini - 55">
      <Frame4 />
    </div>
  );
}