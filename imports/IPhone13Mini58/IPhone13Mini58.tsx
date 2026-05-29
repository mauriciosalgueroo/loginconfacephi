import imgImage from "./e315f8d096cc56b173b394aa0ad0980cb5bf3101.png";

export default function IPhone13Mini58({ onCaptureDUI }: { onCaptureDUI: () => void }) {
  return (
    <div className="bg-white relative size-full flex flex-col items-center justify-center gap-[24px] p-[32px]">
      {/* Success Icon */}
      <div className="flex gap-[8px] items-center">
        <div className="size-[48px] rounded-full bg-[#00693c] flex items-center justify-center">
          <svg className="size-[28px] text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
        </div>
        <p className="font-['Nunito_Sans:Bold',sans-serif] text-[16px] text-[#002a18]">
          ¡Verificación exitosa!
        </p>
      </div>

      {/* Image */}
      <div className="w-[259px] h-[259px]">
        <img alt="" className="size-full object-contain" src={imgImage} />
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-[16px] w-full max-w-[311px]">
        <button
          onClick={onCaptureDUI}
          className="bg-[#00693c] h-[48px] rounded-[8px] w-full"
        >
          <p className="font-['Nunito_Sans:Bold',sans-serif] leading-[24px] text-[16px] text-center text-white tracking-[0.2px]">
            Capturar DUI
          </p>
        </button>
        <button className="h-[48px] rounded-[8px] w-full border border-[#00693c]">
          <p className="font-['Nunito_Sans:Bold',sans-serif] leading-[24px] text-[#00693c] text-[16px] text-center tracking-[0.2px]">
            Salir
          </p>
        </button>
      </div>
    </div>
  );
}
