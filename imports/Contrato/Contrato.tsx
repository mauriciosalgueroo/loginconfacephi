import svgPaths from "./svg-m75lsawall";

function Notch() {
  return <div className="absolute h-[30px] left-0 right-0 top-0" data-name="Notch" />;
}

function NetworkSignalDark() {
  return (
    <div className="h-[14px] relative shrink-0 w-[20px]" data-name="Network Signal / Dark">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 14">
        <g id="Network Signal / Dark">
          <path clipRule="evenodd" d={svgPaths.p1f162900} fill="var(--fill-0, #1E1E1E)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p1d5dbe40} fill="var(--fill-0, #1E1E1E)" fillRule="evenodd" id="Path_2" />
          <path clipRule="evenodd" d={svgPaths.p18019e00} fill="var(--fill-0, #1E1E1E)" fillRule="evenodd" id="Path_3" />
          <path clipRule="evenodd" d={svgPaths.p342c3400} fill="var(--fill-0, #1E1E1E)" fillRule="evenodd" id="Empty Bar" />
          <path clipRule="evenodd" d={svgPaths.p1f162900} fill="var(--fill-0, #3F3F3F)" fillRule="evenodd" id="Path_4" />
          <path clipRule="evenodd" d={svgPaths.p1d5dbe40} fill="var(--fill-0, #3F3F3F)" fillRule="evenodd" id="Path_5" />
          <path clipRule="evenodd" d={svgPaths.p18019e00} fill="var(--fill-0, #3F3F3F)" fillRule="evenodd" id="Path_6" />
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
          <path d={svgPaths.p3b5b0900} fill="var(--fill-0, #3F3F3F)" id="Path" />
          <path d={svgPaths.p3392c6f0} fill="var(--fill-0, #3F3F3F)" id="Path_2" />
          <path d={svgPaths.p932c700} fill="var(--fill-0, #3F3F3F)" id="Path_3" />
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
          <path d={svgPaths.p22ccdb00} fill="var(--fill-0, #1E1E1E)" id="Rectangle 23" />
          <path clipRule="evenodd" d={svgPaths.p48c4400} fill="var(--fill-0, #1E1E1E)" fillRule="evenodd" id="Rectangle 21 (Stroke)" />
          <rect fill="var(--fill-0, #3F3F3F)" height="8" id="Rectangle 20" rx="1" width="19" x="2" y="2" />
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
            <path d={svgPaths.p309cf100} fill="var(--fill-0, #3F3F3F)" />
            <path d={svgPaths.p1285b880} fill="var(--fill-0, #3F3F3F)" />
            <path d={svgPaths.pa9bea00} fill="var(--fill-0, #3F3F3F)" />
            <path d={svgPaths.p1d3f77f0} fill="var(--fill-0, #3F3F3F)" />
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
    <div className="absolute h-[44px] left-0 overflow-clip right-0 top-0" data-name="Status Bar">
      <Notch />
      <StatusIcons />
      <Indicator />
      <TimeDark />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[483px] items-center left-[15px] not-italic overflow-clip text-[#3f3f3f] top-[96px] tracking-[0.1px] w-[345px]">
      <p className="font-['Nunito_Sans:ExtraBold',sans-serif] leading-[27.5px] min-w-full relative shrink-0 text-[22px] w-[min-content]">ANEXO CONTRATO PROMERICA BANCA MÓVIL</p>
      <div className="font-['Nunito_Sans:Regular',sans-serif] leading-[0] relative shrink-0 text-[16px] w-[343px] whitespace-pre-wrap">
        <p className="leading-[24px] mb-[36px]">{`Banco Promerica, S.A. pone a disposición del Cliente la aplicación "Promerica Banca Móvil", por medio de la cual se podrán realizar transacciones de una forma mucho más rápida y ágil. Para poder hacer uso de la aplicación deben conocerse y aceptarse los siguientes`}</p>
        <p className="leading-[24px] mb-[36px]">Términos y Condiciones del Servicio:</p>
        <ol className="list-decimal mb-[36px]" start="1">
          <li className="mb-0 ms-[24px]">
            <span className="leading-[24px]">{`﻿﻿﻿El presente anexo será parte integrante al contrato de Servicio Promerica Home Banking.`}</span>
          </li>
          <li className="ms-[24px]">
            <span className="leading-[24px]">{`﻿﻿﻿Para utilizar la aplicación "Promerica Banca Móvil" el Cliente deberá haber contratado previamente los servicios bancarios electrónicos por internet (Promerica`}</span>
          </li>
        </ol>
        <p className="leading-[24px] mb-[36px]">Home Banking) a</p>
        <p className="leading-[24px]">{`través de las agencias del Banco. Posterior a su contratación se le proporcionará un usuario y clave para el acceso de Promerica Home Banking. El uso de la aplicación "Promerica Banca Móvil" queda sujeto a las mismas cláusulas y condiciones establecidas en el contrato del Servicio Promerica`}</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[15px] top-[656px] w-[345px]">
      <div className="bg-[#00693c] h-[48px] relative rounded-[8px] shrink-0 w-full" data-name="Button - Primary">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[16px] py-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Nunito_Sans:Bold',sans-serif] leading-[24px] min-w-px not-italic relative text-[16px] text-center text-white tracking-[0.2px]">Aceptar</p>
          </div>
        </div>
      </div>
      <div className="h-[48px] relative rounded-[8px] shrink-0 w-full" data-name="Button - Tertiary">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[16px] py-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Nunito_Sans:Bold',sans-serif] leading-[24px] min-w-px not-italic relative text-[#00693c] text-[16px] text-center tracking-[0.2px]">No Acepto</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="h-[24px] relative shrink-0 w-[20px]">
      <div className="absolute inset-[-25%_-40%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
          <g id="Frame 99789">
            <g filter="url(#filter0_d_3_3435)" id="Exclude">
              <path d={svgPaths.p33f669c0} fill="var(--fill-0, #00693C)" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="36" id="filter0_d_3_3435" width="36" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset />
              <feGaussianBlur stdDeviation="4" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.117647 0 0 0 0 0.117647 0 0 0 0 0.117647 0 0 0 0.1 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_3_3435" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_3_3435" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <Frame1 />
      <div className="flex flex-[1_0_0] flex-col font-['Nunito_Sans:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#3f3f3f] text-[16px] tracking-[0.2px]">
        <p className="leading-[24px]">Confirmo que he leído y acepto los términos y condiciones</p>
      </div>
    </div>
  );
}

export default function Contrato() {
  return (
    <div className="bg-white relative size-full" data-name="Contrato">
      <Frame2 />
      <div className="absolute h-[44px] left-0 top-[44px] w-[375px]" data-name="Component 16">
        <p className="absolute font-['Nunito_Sans:SemiBold',sans-serif] inset-[27.27%_13.87%_36.36%_14.13%] leading-[normal] not-italic text-[#383838] text-[14px] text-center">Términos y condiciones</p>
      </div>
      <Frame3 />
      <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[16px] min-w-[20px] top-[594px] w-[341px]" data-name="Checkbox">
        <Frame />
      </div>
    </div>
  );
}