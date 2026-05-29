import { useEffect, useRef, useState } from 'react';
import imgImg18711 from "./c63a56b6359cfc10f5ea6df52b99c4b102a774fc.png";

export default function IPhone13Mini60({ onCaptureBack }: { onCaptureBack: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [photoTaken, setPhotoTaken] = useState(false);
  const [photoSrc, setPhotoSrc] = useState<string>('');
  const [useSimulation, setUseSimulation] = useState(false);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      // Usar cámara trasera para documentos
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setCameraActive(true);
        setUseSimulation(false);
      }
    } catch (error) {
      // Si falla, usar simulación silenciosamente
      setUseSimulation(true);
      setCameraActive(true);
    }
  };

  const capturePhoto = () => {
    if (useSimulation) {
      // En simulación, simplemente avanzar
      setPhotoTaken(true);
      return;
    }

    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const photoData = canvas.toDataURL('image/png');
        setPhotoSrc(photoData);
        setPhotoTaken(true);
      }
    }
  };

  const retakePhoto = () => {
    setPhotoTaken(false);
    setPhotoSrc('');
  };

  useEffect(() => {
    startCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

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

      {/* Frente Capturado Card */}
      <div className="bg-[#1e1e1e] rounded-[8px] p-[24px] w-full max-w-[343px]">
        <div className="flex gap-[8px] mb-[8px]">
          <div className="bg-[#d9f4e9] rounded-[4px] px-[6px] py-[3px] flex items-center gap-[6px]">
            <div className="size-[16px] rounded-full bg-[#0f804f] flex items-center justify-center">
              <svg className="size-[12px] text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </div>
            <span className="font-['Nunito_Sans:Regular',sans-serif] text-[12px] text-[#1e1e1e]">Frente</span>
          </div>
        </div>

        <div className="rounded-[8px] overflow-hidden border border-[#0f804f] mb-[8px]">
          <img alt="DUI Capturado" className="w-full h-[153px] object-cover" src={imgImg18711} />
        </div>

        <p className="font-['Nunito_Sans:Regular',sans-serif] text-[14px] text-center text-white">
          Foto capturada
        </p>
      </div>

      {/* Reverso - Camera/Photo Area */}
      <div className="w-full max-w-[343px]">
        <div className="flex gap-[8px] mb-[8px]">
          <div className={`rounded-[4px] px-[6px] py-[3px] flex items-center gap-[6px] ${photoTaken ? 'bg-[#d9f4e9]' : 'bg-[#e9e9e9]'}`}>
            {photoTaken && (
              <div className="size-[16px] rounded-full bg-[#0f804f] flex items-center justify-center">
                <svg className="size-[12px] text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
              </div>
            )}
            <span className="font-['Nunito_Sans:Regular',sans-serif] text-[12px] text-[#1e1e1e]">Reverso</span>
          </div>
        </div>

        <div className="bg-gray-100 rounded-[8px] w-full h-[180px] flex flex-col items-center justify-center border-2 border-dashed border-[#0f804f] overflow-hidden relative mb-[8px]">
          {/* Simulación visual */}
          {useSimulation && !photoTaken && (
            <div className="flex flex-col items-center justify-center gap-[12px] p-[16px]">
              <svg className="size-[48px] text-[#0f804f]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 15.5c1.93 0 3.5-1.57 3.5-3.5s-1.57-3.5-3.5-3.5-3.5 1.57-3.5 3.5 1.57 3.5 3.5 3.5z"/>
                <path d="M20 4h-3.17L15 2H9L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-8 13c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
              </svg>
              <p className="font-['Nunito_Sans:Bold',sans-serif] text-[12px] text-[#0f804f] text-center">
                Vista de cámara
              </p>
            </div>
          )}

          {/* Video de cámara real */}
          {!useSimulation && !photoTaken && (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
              {cameraActive && (
                <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-red-500 rounded-full px-2 py-1 z-10">
                  <div className="size-1.5 bg-white rounded-full animate-pulse" />
                  <span className="text-white text-[9px] font-medium">REC</span>
                </div>
              )}
            </>
          )}

          {/* Foto capturada (cámara real) */}
          {photoTaken && photoSrc && !useSimulation && (
            <img
              src={photoSrc}
              alt="DUI reverso capturado"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}

          {/* Simulación de foto capturada */}
          {photoTaken && useSimulation && (
            <div className="flex flex-col items-center justify-center gap-[12px] p-[16px]">
              <svg className="size-[48px] text-green-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
              <p className="font-['Nunito_Sans:Bold',sans-serif] text-[12px] text-[#0f804f] text-center">
                Foto capturada
              </p>
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </div>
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
      <div className="w-full max-w-[312px] flex flex-col gap-[16px]">
        {!photoTaken && (
          <button
            onClick={capturePhoto}
            className="bg-[#dc3545] h-[48px] rounded-[8px] w-full"
          >
            <p className="font-['Nunito_Sans:Bold',sans-serif] leading-[24px] text-[16px] text-center text-white tracking-[0.2px]">
              Capturar Reverso
            </p>
          </button>
        )}

        {photoTaken && (
          <>
            <button
              onClick={onCaptureBack}
              className="bg-[#00693c] h-[48px] rounded-[8px] w-full"
            >
              <p className="font-['Nunito_Sans:Bold',sans-serif] leading-[24px] text-[16px] text-center text-white tracking-[0.2px]">
                Continuar
              </p>
            </button>
            <button
              onClick={retakePhoto}
              className="h-[48px] rounded-[8px] w-full border border-[#00693c]"
            >
              <p className="font-['Nunito_Sans:Bold',sans-serif] leading-[24px] text-[#00693c] text-[16px] text-center tracking-[0.2px]">
                Tomar de nuevo
              </p>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
