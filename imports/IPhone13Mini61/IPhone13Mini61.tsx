import imgImg18711 from "./6fc6cf8b834ff427068e79620222f9350ff5fcf8.png";

export default function IPhone13Mini61({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="bg-white relative size-full flex flex-col items-center justify-center gap-[16px] p-[32px]">
      {/* Header */}
      <div className="flex gap-[8px] items-start w-full max-w-[343px]">
        <div className="size-[48px] rounded-full bg-[#00693c] flex items-center justify-center shrink-0">
          <svg className="size-[28px] text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
          </svg>
        </div>
        <p className="font-['Nunito_Sans:Bold',sans-serif] text-[16px] text-[#3f3f3f] flex-1">
          <span className="text-[#0f804f]">Captura el reverso de tu DUI</span>
          <span> con buena iluminación</span>
        </p>
      </div>

      {/* Captured Images Card */}
      <div className="bg-[#1e1e1e] rounded-[8px] p-[24px] w-full max-w-[343px]">
        <div className="flex gap-[8px] justify-between mb-[8px]">
          <div className="bg-[#d9f4e9] rounded-[4px] px-[6px] py-[3px] flex items-center gap-[6px]">
            <div className="size-[16px] rounded-full bg-[#0f804f] flex items-center justify-center">
              <svg className="size-[12px] text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </div>
            <span className="font-['Nunito_Sans:Regular',sans-serif] text-[12px] text-[#1e1e1e]">Frente</span>
          </div>
          <div className="bg-[#d9f4e9] rounded-[4px] px-[6px] py-[3px] flex items-center gap-[6px]">
            <div className="size-[16px] rounded-full bg-[#0f804f] flex items-center justify-center">
              <svg className="size-[12px] text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </div>
            <span className="font-['Nunito_Sans:Regular',sans-serif] text-[12px] text-[#1e1e1e]">Reverso</span>
          </div>
        </div>

        <div className="rounded-[8px] overflow-hidden border border-[#0f804f] mb-[8px]">
          <img alt="DUI Capturado" className="w-full h-[153px] object-cover" src={imgImg18711} />
        </div>

        <p className="font-['Nunito_Sans:Regular',sans-serif] text-[14px] text-center text-white">
          Foto capturada
        </p>
      </div>

      {/* Tips Card */}
      <div className="bg-[#eee] rounded-[8px] p-[16px] w-full max-w-[343px]">
        <div className="flex gap-[6px] items-center mb-[6px]">
          <div className="size-[32px]">
            <svg className="size-full" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          <p className="font-['Nunito_Sans:Bold',sans-serif] text-[12px] text-[#3f3f3f]">
            Tips para una captura exitosa:
          </p>
        </div>
        <ul className="font-['Nunito_Sans:Regular',sans-serif] text-[12px] text-[#3f3f3f] list-disc ml-[18px]">
          <li>Usa luz natural o buena iluminación</li>
          <li>Coloca el DUI sobre fondo oscuro</li>
          <li>Asegura que todos los datos sean legibles</li>
          <li>Evita sombras o brillos en el documento</li>
        </ul>
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-[16px] w-full max-w-[312px]">
        <button
          onClick={onContinue}
          className="bg-[#00693c] h-[48px] rounded-[8px] w-full"
        >
          <p className="font-['Nunito_Sans:Bold',sans-serif] leading-[24px] text-[16px] text-center text-white tracking-[0.2px]">
            Continuar
          </p>
        </button>
        <button className="h-[48px] rounded-[8px] w-full border border-[#00693c]">
          <p className="font-['Nunito_Sans:Bold',sans-serif] leading-[24px] text-[#00693c] text-[16px] text-center tracking-[0.2px]">
            Reintentar
          </p>
        </button>
      </div>
    </div>
  );
}
