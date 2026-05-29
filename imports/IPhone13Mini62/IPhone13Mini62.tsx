import imgImage5 from "./0508605a199c6c3072da957a48eb78636ddc3710.png";
import imgImage from "./2f56d62add2ef00bb93dd40f43016c3f0f0da6f0.png";

export default function IPhone13Mini62({ onCreatePassword }: { onCreatePassword: () => void }) {
  return (
    <div className="bg-white relative size-full flex flex-col items-center justify-center gap-[16px] p-[32px]">
      {/* Success Header */}
      <div className="flex gap-[8px] items-center">
        <div className="size-[48px] rounded-full bg-[#00693c] flex items-center justify-center">
          <svg className="size-[28px] text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
        </div>
        <p className="font-['Nunito_Sans:Bold',sans-serif] text-[16px] text-[#3f3f3f]">
          ¡Verificación exitosa!
        </p>
      </div>

      {/* Document Images */}
      <div className="w-[186px] h-[116px] rounded-[6px] overflow-hidden">
        <img alt="" className="size-full object-cover" src={imgImage5} />
      </div>

      <div className="w-[186px] h-[116px] rounded-[6px] overflow-hidden">
        <img alt="" className="size-full object-cover" src={imgImage} />
      </div>

      {/* Security Message */}
      <div className="bg-[#eef7e6] border-2 border-[#00693c] rounded-[8px] p-[16px] w-full max-w-[303px]">
        <div className="flex gap-[6px] items-center">
          <div className="size-[32px]">
            <svg className="size-full text-[#00693c]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
            </svg>
          </div>
          <p className="font-['Nunito_Sans:Bold',sans-serif] text-[12px] text-[#3f3f3f] flex-1">
            Tus datos han sido procesados y cifrados de forma segura
          </p>
        </div>
      </div>

      {/* Button */}
      <div className="w-full max-w-[312px]">
        <button
          onClick={onCreatePassword}
          className="bg-[#00693c] h-[48px] rounded-[8px] w-full"
        >
          <p className="font-['Nunito_Sans:Bold',sans-serif] leading-[24px] text-[16px] text-center text-white tracking-[0.2px]">
            Crear contraseña
          </p>
        </button>
      </div>
    </div>
  );
}
