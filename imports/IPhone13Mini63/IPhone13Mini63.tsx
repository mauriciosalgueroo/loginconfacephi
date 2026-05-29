import svgPaths from "./svg-9ogdwzdgk0";
import imgImage7 from "./71dea2186a25c207dcd0a272b37dfd31a29419fe.png";

function IsotipoEstrellaFullColor() {
  return (
    <div className="absolute inset-[8.33%_4.17%]" data-name="Isotipo estrella - Full color 4">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 51.3333 46.6667">
        <g clipPath="url(#clip0_28_607)" id="Isotipo estrella - Full color 4">
          <path d={svgPaths.pd577900} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p2e613480} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_28_607">
            <rect fill="white" height="46.6667" width="51.3333" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <div className="relative shrink-0 size-[56px]" data-name="Isotipo - Estrella">
        <IsotipoEstrellaFullColor />
      </div>
      <p className="[word-break:break-word] font-['Nunito_Sans:Bold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#d4ecc1] text-[32px] w-[min-content]">Tu Súper App está lista para ti</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[343px]">
      <p className="[word-break:break-word] font-['Nunito_Sans:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[16px] text-white w-[343px]">
        <span className="leading-[normal]">{`Este `}</span>
        <span className="font-['Nunito_Sans:Bold',sans-serif] leading-[normal]">iPhone 15 Pro</span>
        <span className="leading-[normal]">{` será tu único dispositivo autorizado. Activa las notificaciones para poder utilizar Autoriza.`}</span>
      </p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[24px] items-start left-1/2 top-[calc(50%+116px)] w-[343px]">
      <Frame />
      <Frame2 />
    </div>
  );
}

export default function IPhone13Mini() {
  return (
    <div className="relative size-full" style={{ backgroundImage: "linear-gradient(204.789deg, rgb(0, 105, 60) 0%, rgb(19, 45, 34) 100%)" }} data-name="iPhone 13 mini - 63">
      <Frame1 />
      <div className="absolute bg-[#00693c] content-stretch flex h-[48px] items-center justify-center left-[16px] px-[16px] py-[12px] rounded-[8px] top-[717px] w-[343px]" data-name="Button - Primary">
        <p className="[word-break:break-word] flex-[1_0_0] font-['Nunito_Sans:Bold',sans-serif] leading-[24px] min-w-px not-italic relative text-[16px] text-center text-white tracking-[0.2px]">Ingresar a Súper App</p>
      </div>
      <div className="absolute h-[333px] left-0 top-0 w-[375px]" data-name="image 7">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage7} />
      </div>
    </div>
  );
}