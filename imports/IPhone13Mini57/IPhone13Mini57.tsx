import svgPaths from "./svg-mi2nvslkyp";
import imgEllipse1 from "./9d44aa7a7b91dde2444b2862ab15f08e9fd04675.png";

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[289px] items-start relative shrink-0 w-[260px]">
      <div className="h-[260px] relative shrink-0 w-full">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="260" src={imgEllipse1} width="260" />
      </div>
      <div className="flex flex-col font-['Nunito_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#3f3f3f] text-[14px] text-center tracking-[0.1px] w-full">
        <p className="leading-[21px]">Ubica tu rostro en el círculo para la foto</p>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[16.67%_10.44%_20.83%_10.31%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.36 20">
        <g id="Group">
          <path d={svgPaths.p2f449900} fill="var(--fill-0, #00693C)" id="Vector" />
          <path d={svgPaths.p35b89f00} fill="var(--fill-0, #00693C)" id="Vector_2" />
          <path d={svgPaths.p2c01980} fill="var(--fill-0, #00693C)" id="Vector_3" />
          <path d={svgPaths.p1b742500} fill="var(--fill-0, #00693C)" id="Vector_4" />
          <path d={svgPaths.p260c1500} fill="var(--fill-0, #69BE28)" id="Vector_5" />
          <path d={svgPaths.p3033200} fill="var(--fill-0, #69BE28)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="Accion_camara">
        <Group />
      </div>
      <div className="flex flex-col font-['Nunito_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#3f3f3f] text-[12px] tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[18px]">Para una mejor captura:</p>
      </div>
    </div>
  );
}

function FacephiLocal() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white content-stretch flex flex-col gap-[16px] items-center left-[calc(50%+0.5px)] p-[16px] rounded-[8px] top-1/2 w-[344px]" data-name="Facephi.local">
      <div className="flex flex-col font-['Nunito_Sans:ExtraBold',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#3f3f3f] text-[18px] text-center tracking-[0.5px] w-[min-content]">
        <p className="leading-[22.5px]">Centra tu rostro dentro del círculo</p>
      </div>
      <Frame1 />
      <div className="bg-[#eee] relative rounded-[8px] shrink-0 w-full" data-name="Card - outstanding gray">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center p-[16px] relative size-full">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px relative" data-name=".slot">
              <Frame />
              <div className="flex flex-col font-['Nunito_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#3f3f3f] text-[12px] tracking-[0.1px] w-full">
                <ul className="list-disc">
                  <li className="mb-0 ms-[18px]">
                    <span className="leading-[18px]">Busca un lugar iluminado</span>
                  </li>
                  <li className="ms-[18px]">
                    <span className="leading-[18px]">Procura que el fondo sea neutro</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function IPhone13Mini() {
  return (
    <div className="bg-white relative size-full" data-name="iPhone 13 mini - 57">
      <FacephiLocal />
      <div className="absolute bg-[#00693c] content-stretch flex h-[48px] items-center justify-center left-[32px] px-[16px] py-[12px] rounded-[8px] top-[740px] w-[312px]" data-name="Button - Primary">
        <p className="flex-[1_0_0] font-['Nunito_Sans:Bold',sans-serif] leading-[24px] min-w-px not-italic relative text-[16px] text-center text-white tracking-[0.2px]">Continuar</p>
      </div>
    </div>
  );
}