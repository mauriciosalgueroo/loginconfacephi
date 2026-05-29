export default function SinNada() {
  return (
    <div className="relative size-full bg-gradient-to-br from-[#00693c] to-[#132d22]">
      {/* Logo */}
      <div className="absolute top-[52px] left-1/2 -translate-x-1/2">
        <svg className="h-[32px] w-[160px]" fill="white" viewBox="0 0 160 32">
          <text x="50%" y="50%" dominantBaseline="middle" fontFamily="sans-serif" fontSize="14" fontWeight="bold" textAnchor="middle">
            Grupo Promerica
          </text>
        </svg>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-[123px] left-1/2 -translate-x-1/2 w-[486px] h-[208px] opacity-30">
        <svg viewBox="0 0 486 208" fill="none">
          <ellipse cx="243" cy="104" fill="#DFF0E8" opacity="0.5" rx="200" ry="80" />
        </svg>
      </div>

      {/* Main Content Card */}
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[30px] shadow-lg" style={{ height: '574px' }}>
        <div className="flex flex-col items-center justify-center p-[32px] pt-[48px]">
          {/* Title */}
          <h1 className="font-['Nunito_Sans:Bold',sans-serif] text-[32px] leading-tight text-[#00693c] mb-[24px]">
            Bienvenido a tú<br />Súper App
          </h1>

          {/* Username Input */}
          <div className="w-full max-w-[343px] mb-[16px]">
            <label className="font-['Nunito_Sans:Bold',sans-serif] text-[16px] text-[#3f3f3f] pl-[8px] mb-[4px] block">
              Usuario
            </label>
            <input
              type="text"
              placeholder="MAURICIOSAL"
              className="w-full h-[48px] px-[16px] border border-[#c4c4c4] rounded-[8px] font-['Nunito_Sans:Regular',sans-serif] text-[16px] text-[#949494]"
            />
          </div>

          {/* Password Input */}
          <div className="w-full max-w-[343px] mb-[16px]">
            <label className="font-['Nunito_Sans:Bold',sans-serif] text-[16px] text-[#3f3f3f] pl-[8px] mb-[4px] block">
              Contraseña
            </label>
            <div className="relative">
              <input
                type="password"
                placeholder="************"
                className="w-full h-[48px] px-[16px] pr-[48px] border border-[#c4c4c4] rounded-[8px] font-['Nunito_Sans:Regular',sans-serif] text-[16px] text-[#949494]"
              />
              <button className="absolute right-[16px] top-1/2 -translate-y-1/2">
                <svg className="size-[24px] text-[#00693c]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* First time text */}
          <div className="flex gap-[6px] items-center mb-[16px]">
            <p className="font-['Nunito_Sans:SemiBold',sans-serif] text-[14px] text-[#051738]">
              ¿Primera vez que ingresas?
            </p>
            <button className="font-['Nunito_Sans:Bold',sans-serif] text-[14px] text-[#00693c] underline">
              Crear usuario
            </button>
          </div>

          {/* Login Button */}
          <div className="w-full max-w-[343px] mb-[16px]">
            <button className="bg-[#00693c] h-[48px] rounded-[8px] w-full">
              <p className="font-['Nunito_Sans:Bold',sans-serif] leading-[24px] text-[16px] text-center text-white tracking-[0.2px]">
                Ingresar
              </p>
            </button>
          </div>

          {/* Forgot password */}
          <div className="w-full max-w-[343px] mb-[16px]">
            <button className="h-[48px] rounded-[8px] w-full">
              <p className="font-['Nunito_Sans:Bold',sans-serif] leading-[24px] text-[#00693c] text-[16px] text-center tracking-[0.2px]">
                Olvidaste tu usuario o contraseña
              </p>
            </button>
          </div>

          {/* Quick Access Buttons */}
          <div className="flex gap-[4px] w-full max-w-[343px]">
            <button className="flex-1 border border-[#b5b5b5] rounded-[8px] p-[8px] flex flex-col items-center gap-[4px] h-[59px]">
              <svg className="h-[25px] w-[20px]" fill="black" viewBox="0 0 20 26">
                <path d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
              </svg>
              <span className="font-['Nunito_Sans:Bold',sans-serif] text-[12px] text-[#051738]">
                Autoriza
              </span>
            </button>

            <button className="flex-1 border border-[#b5b5b5] rounded-[8px] p-[8px] flex flex-col items-center gap-[4px] h-[59px]">
              <svg className="h-[22px] w-[25px]" fill="black" viewBox="0 0 25 22">
                <path d="M20 2H4c-1.11 0-1.99.89-1.99 2L2 20c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V4c0-1.11-.89-2-2-2zm-8 2.75c1.24 0 2.25 1.01 2.25 2.25s-1.01 2.25-2.25 2.25S9.75 8.24 9.75 7 10.76 4.75 12 4.75zM17 17H7v-1.5c0-1.67 3.33-2.5 5-2.5s5 .83 5 2.5V17z"/>
              </svg>
              <span className="font-['Nunito_Sans:Bold',sans-serif] text-[12px] text-[#051738]">
                Abrir Cuenta
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
